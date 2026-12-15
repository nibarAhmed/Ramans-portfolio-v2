"use client";
import React from "react";
import { VerticalTimelineElement } from "react-vertical-timeline-component";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

interface TimelineItemProps {
  id: string;
  type: string;
  date: string;
  title: string;
  location: string;
  description: string;
}

const TimelineElement = ({
  id,
  type,
  date,
  title,
  location,
  description,
}: TimelineItemProps) => {
  const isEducation = type === "education";
  return (
    <VerticalTimelineElement
      visible={true}
      key={id}
      date={date}
      contentStyle={{
        background: "rgba(33, 150, 243, 0.1)",
        color: "#fff",
        boxShadow: "0 3px 5px 2px rgba(0, 0, 0, .3)",
      }}
      contentArrowStyle={{ borderRight: "7px solid  rgba(33, 150, 243, 0.4)" }}
      iconStyle={{
        background: isEducation ? "rgb(233, 30, 99)" : "rgb(33, 150, 243)",
        color: "#fff",
      }}
      icon={isEducation ? <FaGraduationCap /> : <FaBriefcase />}
    >
      <h3 className="vertical-timeline-element-title">{title}</h3>
      <h4 className="vertical-timeline-element-subtitle">{location}</h4>
      <p>{description}</p>
    </VerticalTimelineElement>
  );
};

export default TimelineElement;
