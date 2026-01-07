import { useState } from "react";
import supabase from "@/utils/supabase";
import { toast } from "sonner";
import type { Topic } from "@/types";

export const useFetchTopics = () => {
    const [topics, setTopics] = useState<Topic[]>([]);

    const fetchTopics = async (category: string, searchValue?: string) => {
        try {
            const query = supabase.from("topics").select("*").eq("status", "PUBLISH");

            if (searchValue && searchValue.trim() !== "") {
                query.like("title", `%${searchValue}%`);
            }

            if (category && category.trim() !== "") {
                query.eq("category", category);
            }

            const { data, error } = await query;

            if (error) {
                toast.error(error.message);
                return;
            }

            if (data) setTopics(data);
        } catch (error) {
            console.log(error);
            throw error;
        }
    };

    return { topics, fetchTopics };
};
