import { useEffect } from "react";
import { supabase } from "./supabase";

function TestSupabase() {
    useEffect(() => {
        async function testConnection() {
            const { data, error } = await supabase
                .from("trains")
                .select("*");

            console.log("Data:", data);
            console.log("Error:", error);
        }

        testConnection();
    }, []);

    return <h1>Supabase Connection Test</h1>;
}

export default TestSupabase;