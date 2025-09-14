import { useEffect, useState } from "react";
import { client } from "../../services/appWrite-client";
import { Query, Databases } from "appwrite";
import type { filters, work } from "../interfaces";
const database = new Databases(client);

export const useQueryWorks = (filters: filters) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [works, setWorks] = useState<work[] | any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWorks = async () => {
      try {
        setLoading(true);

        const tagList = filters?.tags ?? [];
        const queries =
          tagList.length === 0 || tagList.includes("All")
            ? []
            : tagList.map((t) => Query.equal("tags", t));


        const res = await database.listDocuments(
          `${import.meta.env.VITE_APPWRITE_DATABASE_ID}`,
          "works",
          queries
        );

        const result = res.documents;

        setWorks(result);
      } catch (error) {
        setError(`Failed to fetch works: ${error}`);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };
    fetchWorks();
  }, []);

  return { works, loading, error };
};
