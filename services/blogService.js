import { apiRequest } from "@/utils/apiHelper";

export const getBlogs = () => {
  return apiRequest("/blogs");
};

export const getBlog = (id) => {
  return apiRequest(`/blogs/${id}`);
};

export const createBlog = (formData) => {
  return apiRequest("/blogs", {
    method: "POST",
    body: formData,
  });
};

export const updateBlog = (id, formData) => {
  return apiRequest(`/blogs/${id}`, {
    method: "PUT",
    body: formData,
  });
};

export const deleteBlog = (id) => {
  return apiRequest(`/blogs/${id}`, {
    method: "DELETE",
  });
};