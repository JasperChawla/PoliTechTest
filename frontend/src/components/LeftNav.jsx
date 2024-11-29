import React, { useState } from "react";
import {
  Card,
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
import {
  HomeIcon,
  GlobeAmericasIcon,
  UserCircleIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/solid";

function MultiLevelSidebar({ handleSelectedMenuItem }) {
  const [open, setOpen] = useState(null);
  const [selectedTab, setSelectedTab] = useState(""); // State to track the selected tab

  const handleOpen = (value) => {
    setOpen(open === value ? null : value);
  };

  const handleTabClick = (tabName) => {
    setSelectedTab(tabName); // Update the selected tab
    handleSelectedMenuItem(tabName); // Call the parent handler
  };

  return (
    <Card className="w-full max-w-[12rem] p-1 shadow-xl shadow-blue-gray-900/5 overflow-y-auto text-black">
      <List>
        {/* State Details */}
        <Accordion
          open={open === "stateDetails"}
          icon={
            <ChevronDownIcon
              strokeWidth={2.5}
              className={`mx-auto h-4 w-4 transition-transform ${
                open === "stateDetails" ? "rotate-180" : ""
              }`}
            />
          }
        >
          <ListItem
            className={`px-1 py-1 ${
              selectedTab === "State Details" ? "bg-gray-200" : ""
            }`}
            selected={open === "stateDetails"}
          >
            <AccordionHeader
              onClick={() => {
                handleOpen("stateDetails");
                handleTabClick("State Details");
              }}
              className="border-b-0 p-0.25"
            >
              <ListItemPrefix className="pr-2">
                {" "}
                {/* Added padding-right */}
                <HomeIcon className="h-5 w-5" />
              </ListItemPrefix>
              <Typography
                color="blue-gray"
                className="mr-auto font-normal text-lg"
              >
                State Details
              </Typography>
            </AccordionHeader>
          </ListItem>
          {open === "stateDetails" && (
            <AccordionBody className="py-0 pl-2">
              <List className="py-1 text-black">
                <ListItem
                  onClick={() => handleTabClick("Fairness Analysis")}
                  className={`text-base px-1 py-1 ${
                    selectedTab === "Fairness Analysis" ? "bg-gray-200" : ""
                  }`}
                >
                  Fairness Analysis
                </ListItem>
                <ListItem
                  onClick={() => handleTabClick("Racial Analysis")}
                  className={`text-base px-1 py-1 ${
                    selectedTab === "Racial Analysis" ? "bg-gray-200" : ""
                  }`}
                >
                  Racial Analysis
                </ListItem>
              </List>
            </AccordionBody>
          )}
        </Accordion>

        {/* Plans */}
        <Accordion
          open={open === "plans"}
          icon={
            <ChevronDownIcon
              strokeWidth={2.5}
              className={`mx-auto h-4 w-4 transition-transform ${
                open === "plans" ? "rotate-180" : ""
              }`}
            />
          }
        >
          <ListItem
            className={`px-1 py-1 ${
              selectedTab === "Plans" ? "bg-gray-200" : ""
            }`}
            selected={open === "plans"}
          >
            <AccordionHeader
              onClick={() => {
                handleOpen("plans");
                handleTabClick("Plans");
              }}
              className="border-b-0 p-0.25"
            >
              <ListItemPrefix className="pr-1">
                {" "}
                {/* Added padding-right */}
                <GlobeAmericasIcon className="h-5 w-5" />
              </ListItemPrefix>
              <Typography
                color="blue-gray"
                className="mr-auto font-normal text-lg"
              >
                Plans
              </Typography>
            </AccordionHeader>
          </ListItem>
          {open === "plans" && (
            <AccordionBody className="py-0 pl-2">
              <List className="p-0 text-black">
                <ListItem
                  onClick={() => handleTabClick("Select Plan")}
                  className={`text-base px-1 py-1 ${
                    selectedTab === "Select Plan" ? "bg-gray-200" : ""
                  }`}
                >
                  Select
                </ListItem>
                <ListItem
                  onClick={() => handleTabClick("Compute Plan")}
                  className={`text-base px-1 py-1 ${
                    selectedTab === "Compute Plan" ? "bg-gray-200" : ""
                  }`}
                >
                  Compute
                </ListItem>
                <ListItem
                  onClick={() => handleTabClick("Upload Plan")}
                  className={`text-base px-1 py-1 ${
                    selectedTab === "Upload Plan" ? "bg-gray-200" : ""
                  }`}
                >
                  Upload
                </ListItem>
              </List>
            </AccordionBody>
          )}
        </Accordion>

        {/* MMD Analysis */}
        <ListItem
          className={`px-1 py-1 ${
            selectedTab === "MMD Analysis" ? "bg-gray-200" : ""
          }`}
          onClick={() => handleTabClick("MMD Analysis")}
        >
          <ListItemPrefix className="pr-1">
            {" "}
            {/* Added padding-right */}
            <UserCircleIcon className="h-5 w-5" />
          </ListItemPrefix>
          <Typography color="blue-gray" className="mr-auto font-normal text-lg">
            MMD Analysis
          </Typography>
        </ListItem>
      </List>
    </Card>
  );
}

export default MultiLevelSidebar;
