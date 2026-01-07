import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { useFetchTopics } from "./hooks/use-fetch";

function About() {
    const [searchParams, setSearchParams] = useSearchParams();
    // http://localhost:5173?category=humidity
    const category = searchParams.get("category") || "";

    const { topics, fetchTopics } = useFetchTopics();

    useEffect(() => {
        fetchTopics(category);
    }, []);

    return <div>About</div>;
}

export default About;
