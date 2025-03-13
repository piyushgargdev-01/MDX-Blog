import React, { useState, useEffect } from "react";
import { DocsThemeConfig } from "nextra-theme-docs";
import { FaGithub, FaDiscord } from "react-icons/fa"; // Import icons

const IconWithHover = ({ Icon, link }: { Icon: any; link: string }) => {
  const [mounted, setMounted] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []); // Ensure component mounts only on the client

  if (!mounted) return <Icon size={24} />; // Render only the static icon during SSR

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-block",
        transition: "transform 0.3s ease, color 0.3s ease",
        transform: hover ? "scale(1.2)" : "scale(1)",
        color: hover ? "#1DA1F2" : "inherit",
      }}
    >
      <Icon size={24} />
    </a>
  );
};

const config: DocsThemeConfig = {
  logo: <span>My Project</span>,
  project: {
    link: "https://github.com/shuding/nextra-docs-template",
    icon: (
      <IconWithHover
        Icon={FaGithub}
        link="https://github.com/shuding/nextra-docs-template"
      />
    ),
  },
  chat: {
    link: "https://discord.com",
    icon: <IconWithHover Icon={FaDiscord} link="https://discord.com" />,
  },
  docsRepositoryBase: "https://github.com/shuding/nextra-docs-template",
  footer: {
    text: "Nextra Docs Template",
  },
  nextThemes: {
    defaultTheme: "light",
  },
  components: {
    a: ({ children, href }: { children: React.ReactNode; href?: string }) => {
      const [mounted, setMounted] = useState(false);
      const [hover, setHover] = useState(false);

      useEffect(() => {
        setMounted(true);
      }, []);

      if (!mounted) return <a href={href}>{children}</a>;

      return (
        <a
          href={href}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            color: hover ? "#1DA1F2" : "inherit",
            transition: "color 0.3s ease-in-out",
          }}
        >
          {children}
        </a>
      );
    },
  },
};

export default config;
