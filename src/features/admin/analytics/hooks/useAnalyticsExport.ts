import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

import type {
  AnalyticsDashboardData,
  ApiDateRange,
} from "../types/analytics.types";

const DATE_RANGE_LABELS: Record<ApiDateRange, string> = {
  today: "Today",
  "7d": "Last 7 Days",
  "30d": "Last 30 Days",
  "6m": "Last 6 Months",
  "1y": "Last 1 Year",
};

export const useAnalyticsExport = () => {
  const exportCSV = (data: AnalyticsDashboardData, dateRange: ApiDateRange) => {
    const rows: string[][] = [];

    const addSection = (title: string) => {
      rows.push([]);
      rows.push([title]);
      rows.push(["Metric", "Value"]);
    };

    const addRows = (items: [string, string | number][]) => {
      items.forEach(([label, value]) => {
        rows.push([label, String(value)]);
      });
    };

    const addTable = (title: string, headers: string[], items: string[][]) => {
      rows.push([]);
      rows.push([title]);
      rows.push(headers);
      items.forEach((item) => rows.push(item));
    };

    rows.push(["TRIPNEST ANALYTICS REPORT"]);
    rows.push(["Date Range", DATE_RANGE_LABELS[dateRange]]);
    rows.push(["Generated At", new Date().toLocaleString("en-IN")]);

    addSection("OVERVIEW");
    addRows([
      ["Total Registered Users", data.overview.totalUsers],
      ["Active Users", data.overview.activeUsers],
      ["Blocked Users", data.overview.blockedUsers],
      ["Total Trips", data.overview.totalTrips],
      ["Total Itineraries", data.overview.totalItineraries],
      ["Total TripTales", data.overview.totalTripTales],
    ]);

    addTable(
      "USER REGISTRATION TRENDS",
      ["Date", "New Registrations"],
      data.userRegistrationTrends.map((item) => [
        item.label,
        String(item.signups),
      ]),
    );

    addTable(
      "TRIP CREATION TRENDS",
      ["Date", "Trips Created"],
      data.tripTrends.map((item) => [item.label, String(item.trips)]),
    );

    addTable(
      "POPULAR DESTINATIONS",
      ["Destination", "Trip Count"],
      data.itineraryAnalytics.popularDestinations.map((item) => [
        item.name,
        String(item.count),
      ]),
    );

    addTable(
      "TRAVEL MODE DISTRIBUTION",
      ["Travel Mode", "Count"],
      data.itineraryAnalytics.travelModes.map((item) => [
        item.name,
        String(item.count),
      ]),
    );

    addTable(
      "TRIP TYPE DISTRIBUTION",
      ["Trip Type", "Count"],
      data.itineraryAnalytics.tripTypes.map((item) => [
        item.name,
        String(item.count),
      ]),
    );

    addSection("TRIPTALES ANALYTICS");
    addRows([
      ["Total TripTales", data.tripTalesAnalytics.totalPosts],
      ["Published TripTales", data.tripTalesAnalytics.publishedPosts],
      ["Blocked TripTales", data.tripTalesAnalytics.blockedPosts],
      ["Total Likes", data.tripTalesAnalytics.totalLikes],
      ["Total Comments", data.tripTalesAnalytics.totalComments],
    ]);

    addTable(
      "TRIPTALES PUBLICATION TRENDS",
      ["Date", "Published Stories"],
      data.tripTalesAnalytics.publicationTrends.map((item) => [
        item.label,
        String(item.stories),
      ]),
    );

    addSection("MODERATION ANALYTICS");
    addRows([
      ["Total Reports", data.moderationAnalytics.totalReports],
      ["Pending Reports", data.moderationAnalytics.pendingReports],
      ["Resolved Reports", data.moderationAnalytics.resolvedReports],
      ["Rejected Reports", data.moderationAnalytics.rejectedReports],
    ]);

    addTable(
      "REPORTS BY REASON",
      ["Reason", "Count"],
      data.moderationAnalytics.reportsByReason.map((item) => [
        item.reason,
        String(item.count),
      ]),
    );

    addTable(
      "REPORTS OVER TIME",
      ["Date", "Reports"],
      data.moderationAnalytics.reportsOverTime.map((item) => [
        item.label,
        String(item.reports),
      ]),
    );

    const escapeCSV = (value: string) => {
      const escaped = value.replace(/"/g, '""');
      return `"${escaped}"`;
    };

    const csvContent = rows
      .map((row) => row.map(escapeCSV).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `TripNest_Analytics_${dateRange}_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // PDF EXPORT
  const exportPDF = async (element: HTMLElement, dateRange: ApiDateRange) => {
    await document.fonts.ready;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#F8FAFC",
      logging: false,
      windowWidth: element.scrollWidth,
    });

    const imageData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imageWidth = pageWidth;
    const imageHeight = (canvas.height * imageWidth) / canvas.width;

    let heightLeft = imageHeight;
    let position = 0;

    pdf.addImage(imageData, "PNG", 0, position, imageWidth, imageHeight);

    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position -= pageHeight;

      pdf.addPage();

      pdf.addImage(imageData, "PNG", 0, position, imageWidth, imageHeight);

      heightLeft -= pageHeight;
    }

    pdf.save(
      `TripNest_Analytics_${dateRange}_${new Date()
        .toISOString()
        .slice(0, 10)}.pdf`,
    );
  };

  return {
    exportCSV,
    exportPDF,
  };
};
