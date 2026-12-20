import { axiosInstance } from "@/shared/api/axios";
import { SERVER_ROUTES } from "@/shared/constants/routes.constants";
import type {
  CommentApiResponse,
  CommentResponse,
  CommentsApiResponse,
  CommentsResponse,
  CreatePostApiResponse,
  CreatePostData,
  CreatePostResponse,
  DeleteMyPostApiResponse,
  MyPostApiResponse,
  MyPostResponse,
  MyPostsApiResponse,
  MyPostsQuery,
  MyPostsResponse,
  MyProfileApiResponse,
  MyProfileResponse,
  PostLikesApiResponse,
  PostLikesResponse,
  TogglePostLikeApiResponse,
  TogglePostLikeResponse,
  TripTalesSidebarApiResponse,
  TripTalesSidebarResponse,
  UpdateMyPostApiResponse,
  UpdateMyPostData,
} from "../types/trip-tales.types";

export const tripTalesApi = {
  ////////////create post////////////
  async createPost(postData: CreatePostData): Promise<CreatePostResponse> {
    const formData = new FormData();

    formData.append("title", postData.title);

    formData.append("destination", postData.destination);

    formData.append("content", postData.content);

    //Send tags as JSON.
    //Backend validation will convert this back into an array.
    formData.append("tags", JSON.stringify(postData.tags));

    //Add all images/videos using the same "media" field.
    postData.media.forEach((file) => {
      formData.append("media", file);
    });

    const response = await axiosInstance.post<CreatePostApiResponse>(
      SERVER_ROUTES.CREATE_POST,
      formData,
    );

    console.log(response.data);

    return response.data.data;
  },

  ////////////get posts////////////
  async getPosts(): Promise<CreatePostResponse[]> {
    const response = await axiosInstance.get<{
      success: boolean;
      message: string;
      data: CreatePostResponse[];
    }>(SERVER_ROUTES.GET_POSTS);

    return response.data.data;
  },

  // GET TRIPTALES SIDEBAR DATA
  async getSidebarData(): Promise<TripTalesSidebarResponse> {
    const response = await axiosInstance.get<TripTalesSidebarApiResponse>(
      SERVER_ROUTES.GET_TRIPTALES_SIDEBAR,
    );

    return response.data.data;
  },

  ////////////get post by id////////////
  async getPostById(postId: string): Promise<CreatePostResponse> {
    const response = await axiosInstance.get<{
      success: boolean;
      message: string;
      data: CreatePostResponse;
    }>(SERVER_ROUTES.GET_POST_BY_ID.replace(":postId", postId));

    console.log(response.data.data);

    return response.data.data;
  },

  // GET MY PROFILE
  async getMyProfile(): Promise<MyProfileResponse> {
    const response = await axiosInstance.get<MyProfileApiResponse>(
      SERVER_ROUTES.GET_MY_PROFILE,
    );

    return response.data.data;
  },

  // GET MY POSTS
  async getMyPosts(query: MyPostsQuery = {}): Promise<MyPostsResponse> {
    const response = await axiosInstance.get<MyPostsApiResponse>(
      SERVER_ROUTES.GET_MY_POSTS,
      {
        params: query,
      },
    );

    return response.data.data;
  },

  // GET MY POST BY ID
  async getMyPostById(postId: string): Promise<MyPostResponse> {
    const response = await axiosInstance.get<MyPostApiResponse>(
      SERVER_ROUTES.GET_MY_POST_BY_ID.replace(":postId", postId),
    );

    return response.data.data;
  },

  // UPDATE MY POST
  async updateMyPost(
    postId: string,
    postData: UpdateMyPostData,
  ): Promise<MyPostResponse> {
    const formData = new FormData();

    formData.append("title", postData.title);
    formData.append("destination", postData.destination);
    formData.append("content", postData.content);
    formData.append("tags", JSON.stringify(postData.tags));

    formData.append("keepMediaKeys", JSON.stringify(postData.keepMediaKeys));

    postData.media.forEach((file) => {
      formData.append("media", file);
    });

    const response = await axiosInstance.put<UpdateMyPostApiResponse>(
      SERVER_ROUTES.UPDATE_MY_POST.replace(":postId", postId),
      formData,
    );

    return response.data.data;
  },

  // DELETE MY POST
  async deleteMyPost(postId: string): Promise<string> {
    const response = await axiosInstance.delete<DeleteMyPostApiResponse>(
      SERVER_ROUTES.DELETE_MY_POST.replace(":postId", postId),
    );

    return response.data.data?.id ?? postId;
  },

  // LIKE POST
  async likePost(postId: string): Promise<TogglePostLikeResponse> {
    const response = await axiosInstance.post<TogglePostLikeApiResponse>(
      SERVER_ROUTES.LIKE_POST.replace(":postId", postId),
    );

    return response.data.data;
  },

  // UNLIKE POST
  async unlikePost(postId: string): Promise<TogglePostLikeResponse> {
    const response = await axiosInstance.delete<TogglePostLikeApiResponse>(
      SERVER_ROUTES.UNLIKE_POST.replace(":postId", postId),
    );

    return response.data.data;
  },

  // GET POST LIKES
  async getPostLikes(
    postId: string,
    page = 1,
    limit = 10,
  ): Promise<PostLikesResponse> {
    const response = await axiosInstance.get<PostLikesApiResponse>(
      SERVER_ROUTES.GET_POST_LIKES.replace(":postId", postId),
      {
        params: {
          page,
          limit,
        },
      },
    );

    return response.data.data;
  },

  // CREATE COMMENT
  async createComment(
    postId: string,
    content: string,
  ): Promise<CommentResponse> {
    const response = await axiosInstance.post<CommentApiResponse>(
      SERVER_ROUTES.CREATE_POST_COMMENT.replace(":postId", postId),
      { content },
    );

    return response.data.data;
  },

  // CREATE REPLY
  async createReply(
    commentId: string,
    content: string,
  ): Promise<CommentResponse> {
    const response = await axiosInstance.post<CommentApiResponse>(
      SERVER_ROUTES.CREATE_COMMENT_REPLY.replace(":commentId", commentId),
      { content },
    );

    return response.data.data;
  },

  // GET POST COMMENTS
  async getPostComments(
    postId: string,
    page = 1,
    limit = 10,
  ): Promise<CommentsResponse> {
    const response = await axiosInstance.get<CommentsApiResponse>(
      SERVER_ROUTES.GET_POST_COMMENTS.replace(":postId", postId),
      {
        params: {
          page,
          limit,
        },
      },
    );

    return response.data.data;
  },

  // UPDATE COMMENT
  async updateComment(
    commentId: string,
    content: string,
  ): Promise<CommentResponse> {
    const response = await axiosInstance.patch<CommentApiResponse>(
      SERVER_ROUTES.UPDATE_COMMENT.replace(":commentId", commentId),
      { content },
    );

    return response.data.data;
  },

  // DELETE COMMENT
  async deleteComment(commentId: string): Promise<void> {
    await axiosInstance.delete(
      SERVER_ROUTES.DELETE_COMMENT.replace(":commentId", commentId),
    );
  },
};
