import React from "react";
import { Stack } from "@mui/material";
import { ExperienceContainer, ExperienceWrapper } from "../Experience/ExperienceStyle";
import {
  Card,
  Role,
  Company,
  Date,
  Description,
  Span,
  ExperienceSkillItem,
} from "../Experience/component/ExperienceItemStyle";
import TitleAndDescription from "../../Utils/TitleAndDescription";
import { projects } from "../../DataSource/data";

const Project = () => {
  return (
    <ExperienceContainer id="project">
      <ExperienceWrapper>
        <TitleAndDescription
          title="Project"
          description="Personal projects I have built to practice and grow my skills."
        />
        <Stack gap={"24px"} width={"100%"} alignItems={"center"} padding={"0 16px"} boxSizing={"border-box"}>
          {projects.map((project) => (
            <Card key={project.id}>
              <Stack>
                <Role>{project.title}</Role>
                {project.link && (
                  <Company>
                    <a href={project.link} target="_blank" rel="noreferrer" style={{ color: "inherit" }}>
                      {project.link}
                    </a>
                  </Company>
                )}
                <Date>{project.status}</Date>
              </Stack>
              <Description>
                <Span>{project.desc}</Span>
                {project.skills && (
                  <Stack flexDirection={"row"} gap={"12px"} marginTop={"10px"}>
                    <b>Skills:</b>
                    <Stack flexDirection={"row"} flexWrap={"wrap"} gap={"8px"}>
                      {project.skills.map((skill, index) => (
                        <ExperienceSkillItem key={index}>• {skill}</ExperienceSkillItem>
                      ))}
                    </Stack>
                  </Stack>
                )}
              </Description>
            </Card>
          ))}
        </Stack>
      </ExperienceWrapper>
    </ExperienceContainer>
  );
};

export default Project;
