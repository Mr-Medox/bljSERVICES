import { getPublishedProjects } from "@/lib/api/server-projects";
import PortfolioClient from "./PortfolioClient";

export default async function Portfolio() {
  // Fetch projects from the API on the server
  const projects = await getPublishedProjects({ limit: 10 });

  return <PortfolioClient projects={projects} />;
}

