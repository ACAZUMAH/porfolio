import { useEffect, useState } from "react";
import { client } from "../../services/appWrite-client";
import { Databases } from "appwrite";
import type { Experience } from "../interfaces";

const database = new Databases(client);

export const useGetExperience = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [experiences, setExperiences] = useState<Experience[] | any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const res = async () => {
      try {
        setLoading(true);

        const res = await database.listDocuments(
          `${import.meta.env.VITE_APPWRITE_DATABASE_ID}`,
          "experiences",
        );

        const experiences = res.documents || [];

        setExperiences(experiences);
      } catch (error) {
        setError(`Failed to fetch experiences: ${error}`);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };
    res();
  }, []);

  return { experiences, loading, error };
};
