
import axios from "axios";

const courseApi = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach the existing Express JWT to FastAPI requests
courseApi.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export interface Course {
    id: number;
    course_name: string;
    course_teacher: string;
    description: string;
    user_id?: string;
    created_at?: string;
    updated_at?: string;
}

export interface CourseInput {
    course_name: string;
    course_teacher: string;
    description: string;
}

// Retrieve all courses
export const getCourses = async (): Promise<Course[]> => {
    const response = await courseApi.get<Course[]>("/courses");
    return response.data;
};

// Create a course
export const createCourse = async (
    course: CourseInput
): Promise<Course> => {
    const response = await courseApi.post<Course>("/courses", course);
    return response.data;
};

// Update a course
export const updateCourse = async (
    id: number,
    course: CourseInput
): Promise<Course> => {
    const response = await courseApi.put<Course>(
        `/courses/${id}`,
        course
    );

    return response.data;
};

// Delete a course
export const deleteCourse = async (id: number): Promise<void> => {
    await courseApi.delete(`/courses/${id}`);
};

export default courseApi;
