import { useState } from "react";

const projectData = [
    {
        title: "This website",
        summary: "The site you're looking at right now.",
        accent: "bg-[#fff0f6]",
        content: [
            { type: "text", value: "Built as a personal portfolio website." },
            { type: "text", value: "Designed to reflect my style with playful pixel-art elements and a soft retro feel." },
        ],
    },
    {
        title: "Cohort builder for hip fracture analysis",
        summary: "A clinical data exploration tool with Boolean cohort search and visual analysis.",
        accent: "bg-[#eef7ff]",
        content: [
            { type: "text", value: "A hip fracture analysis platform where users can define cohorts with Boolean search and explore data through visual analysis." },
            { type: "text", value: "You can see the deployed frontend here:" },
            { type: "link", label: "hip-fracture-cohort-builder.vercel.app", href: "https://hip-fracture-cohort-builder.vercel.app/" },
            { type: "text", value: "The ML/backend portion is unfortunately not fully available at the moment." },
        ],
    },
    {
        title: "Airbrb (Mocked Airbnb)",
        summary: "A dummy Airbnb mock, but I made it!",
        accent: "bg-[#fff8dd]",
        content: [
            { type: "text", value: "A mocked Airbnb-style platform built as a full project." },
            { type: "text", value: "You can see the deployed frontend here:" },
            { type: "link", label: "airbrb-z5639630.vercel.app", href: "https://airbrb-z5639630.vercel.app" },
            { type: "text", value: "The frontend is live, but the backend is not currently deployed because hosting it would be too expensive." },
            { type: "text", value: "You can also view the source code here:" },
            { type: "link", label: "GitHub repository", href: "https://github.com/Suzuran555/Hip-fracture-cohort-builder" },
        ],
    },
    {
        title: "AI for software engineer job match",
        summary: "A platform that turns hiring into something closer to the real job.",
        accent: "bg-[#f5efff]",
        content: [
            { type: "text", value: "What if the hiring process was... actually the job itself?" },
            { type: "text", value: "This platform uses AI to simulate a real day in the life of a developer." },
            { type: "text", value: "No whiteboards — just git commits, code reviews, and an AI Product Manager that actually talks to you." },
            { type: "text", value: "Due to limited token budget, some AI-powered features may not always behave as expected." },
            { type: "text", value: "You can see the source code here:" },
            { type: "link", label: "Ai4Recruitment on GitHub", href: "https://github.com/Suzuran555/Ai4Recruitment" },
        ],
    },
];

const Projects = () => {
    const [openProjects, setOpenProjects] = useState({});

    const toggleProject = (title) => {
        setOpenProjects((prev) => ({
            ...prev,
            [title]: !prev[title],
        }));
    };

    return (
        <div className="flex flex-row">
            <div className="bubble-main">
                <header className="left-hand-content">
                    <h1 className="font-['Tiny5'] text-[max(min(8vw,8vh),40px)] text-[var(--main-text)]">
                        my projects
                    </h1>
                </header>

                <div id="content" className="left-hand-content">
                    <span className="font-['Tiny5'] text-[var(--main-text)]">
                        My list of projects includes...
                    </span>

                    <div className="mt-4 flex flex-col gap-4 pr-[2%]">
                        {projectData.map((project) => {
                            const isOpen = openProjects[project.title];

                            return (
                                <div
                                    key={project.title}
                                    className={[
                                        "overflow-hidden rounded-[18px] border-[3px] border-[#342d56]",
                                        "shadow-[5px_5px_0_0_#342d56]",
                                        "transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[7px_7px_0_0_#342d56]",
                                        project.accent,
                                    ].join(" ")}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleProject(project.title)}
                                        className="w-full cursor-pointer bg-transparent px-5 py-4 text-left"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-3">
                                                    <h3 className="m-0 text-left font-['Tiny5'] text-[clamp(20px,2.2vw,30px)] leading-none text-[var(--main-text)]">
                                                        {project.title}
                                                    </h3>
                                                </div>

                                                <p className="mt-3 mb-0 font-['Pixelify_Sans'] text-[clamp(16px,1.5vw,24px)] leading-[1.35] text-[var(--main-text)] opacity-90">
                                                    {project.summary}
                                                </p>
                                            </div>

                                            <img
                                                className={[
                                                    "pixel mt-1 h-7 w-7 shrink-0 transition-transform duration-200",
                                                    isOpen ? "rotate-180" : "",
                                                ].join(" ")}
                                                src="/assets/images/icons/unfold.png"
                                                alt={isOpen ? "fold project details" : "unfold project details"}
                                            />
                                        </div>
                                    </button>

                                    <div
                                        className={[
                                            "grid transition-all duration-300 ease-out",
                                            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                                        ].join(" ")}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="border-t-[3px] border-dashed border-[#342d56]/20 px-5 pb-5 pt-4">
                                                <div className="flex flex-col gap-3">
                                                    {project.content.map((item, index) => {
                                                        if (item.type === "text") {
                                                            return (
                                                                <p
                                                                    key={index}
                                                                    className="m-0 font-['Pixelify_Sans'] text-[clamp(15px,1.35vw,22px)] leading-[1.5] text-[var(--main-text)]"
                                                                >
                                                                    {item.value}
                                                                </p>
                                                            );
                                                        }

                                                        if (item.type === "link") {
                                                            return (
                                                                <a
                                                                    key={index}
                                                                    href={item.href}
                                                                    target="_blank"
                                                                    rel="noreferrer"
                                                                    className={[
                                                                        "inline-block w-fit rounded-[10px] border-[2px] border-[#342d56]",
                                                                        "bg-white px-3 py-2 no-underline",
                                                                        "font-['Pixelify_Sans'] text-[clamp(14px,1.2vw,20px)] font-semibold text-[var(--main-text)]",
                                                                        "shadow-[2px_2px_0_0_#342d56] transition-all duration-150",
                                                                        "hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_0_#342d56]",
                                                                    ].join(" ")}
                                                                >
                                                                    ✦ {item.label}
                                                                </a>
                                                            );
                                                        }

                                                        return null;
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="bubble-sidebar">
                <img className="bounce-anim pixel" src="assets/images/icons/mewo_cloud.png" alt="a cat sitting on a cloud" width="100%"/>
                <img className="bounce-anim pixel" src="assets/images/icons/butterflies.png" alt="a group of butterflies" width="100%"/>
                <img className="bounce-anim pixel" src="assets/images/icons/cat_food.png" alt="a bag of cat food" width="100%"/>
                <img className="bounce-anim pixel" src="assets/images/icons/cat_icecream.png" alt="cat in an ice cream cone" width="100%"/>
                <img className="bounce-anim pixel" src="assets/images/icons/fish.png" alt="some fish" width="100%"/>
                <img className="bounce-anim pixel" src="assets/images/icons/looking_at_yarn.png" alt="cat staring at yarn" width="100%"/>
            </div>
        </div>
    );
};

export default Projects;