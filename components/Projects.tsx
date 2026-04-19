import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

const projects = [
  {
    title: "AI SaaS Webapp",
    description: "An artificial intelligence software-as-a-service platform with subscription management.",
    tech: ["Next.js", "TypeScript", "Tailwind", "OpenAI API"],
    link: "#"
  },
  {
    title: "Financial Application API",
    description: "Secure backend system featuring a comprehensive Chart of Accounts and robust user authentication.",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    link: "#"
  },
  {
    title: "Hotel Booking Platform",
    description: "A full-stack reservation system allowing users to browse rooms, check availability, and book stays.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    link: "#"
  },
  {
    title: "Social Media Website",
    description: "Interactive platform for users to connect, share posts, and engage in real-time conversations.",
    tech: ["MERN Stack", "Socket.io", "Redux"],
    link: "#"
  },
  {
    title: "Enterprise Directory Scanner",
    description: "An advanced Node.js utility for deep directory traversal. It recursively counts files, folders, and extracts page metrics from PDFs, Word, XML, Emails, and even from inside compressed ZIP archives. Includes a custom licensing system.",
    tech: ["Node.js", "Recursive Scanning", "ZIP Parsing", "Licensing Auth"],
    link: "#"
  }
];

export default function Projects() {
  return (
    <div id="projects" className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {projects.map((project, index) => (
        <Card key={index} className="bg-slate-900 border-slate-800 text-white">
          <CardHeader>
            <CardTitle className="text-xl text-cyan-400">{project.title}</CardTitle>
            <CardDescription className="text-slate-400">{project.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span key={i} className="px-2 py-1 bg-slate-800 text-xs rounded-md text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full border-slate-700 hover:bg-slate-800">
              View Project
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}