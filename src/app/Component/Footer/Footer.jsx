import { Linkedin, Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full text-[#123125] py-10 px-4 bg-white">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-4">
        <h2 className="text-3xl font-bold">Contact</h2>
        <p className="text-lg font-semibold">
          Feel free to reach out through any of the platforms below!
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 mt-4 w-full sm:w-auto">
          <a
            href={process.env.NEXT_PUBLIC_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-white bg-[#213b2b] px-4 py-2 rounded-md hover:bg-[#1a2a1f] transition w-full sm:w-auto"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>

          <a
            href={process.env.NEXT_PUBLIC_GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-white bg-[#213b2b] px-4 py-2 rounded-md hover:bg-[#1a2a1f] transition w-full sm:w-auto"
          >
            <Github size={20} />
            GitHub
          </a>

          <a
            href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}
            target="_blank"
            className="flex items-center justify-center gap-2 text-white bg-[#213b2b] px-4 py-2 rounded-md hover:bg-[#1a2a1f] transition w-full sm:w-auto"
          >
            <Mail size={20} />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
