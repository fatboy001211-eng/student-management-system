import axios from "axios";

const courseApi = axios.create({
    baseURL: `${import.meta.env.VITE_FASTAPI_API_URL || "http://127.0.0.1:8000"}/api`,
    headers: { "Content-Type": "application/json" },
});

// Attach the existing Express JWT to FastAPI requests.
courseApi.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

courseApi.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            sessionStorage.removeItem("token");
            if (window.location.pathname !== "/login") {
                window.location.assign("/login");
            }
        }
        return Promise.reject(error);
    },
);

export interface Course {
    id: number;
    course_name: string;
    course_teacher: string;
    description: string | null;
    user_id?: string;
    created_at?: string;
    updated_at?: string;
}

export interface CourseInput {
    course_name: string;
    course_teacher: string;
    description: string;
}

export const getCourses = async (): Promise<Course[]> => {
    const response = await courseApi.get<Course[]>("/courses");
    return response.data;
};

export const createCourse = async (course: CourseInput): Promise<Course> => {
    const response = await courseApi.post<Course>("/courses", course);
    return response.data;
};

export const updateCourse = async (id: number, course: CourseInput): Promise<Course> => {
    const response = await courseApi.put<Course>(`/courses/${id}`, course);
    return response.data;
};

export const deleteCourse = async (id: number): Promise<void> => {
    await courseApi.delete(`/courses/${id}`);
};

export default courseApi;
