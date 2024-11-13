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
  ChevronRightIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/solid";

function MultiLevelSidebar({ setSelectedMenuItem }) {
  const [open, setOpen] = useState(null);

  const handleOpen = (value) => {
    setOpen(open === value ? null : value);
  };

  return (
    <Card className="w-full max-w-[12rem] p-1 shadow-xl shadow-blue-gray-900/5 overflow-y-auto">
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
          <ListItem className="px-0 py-2" selected={open === "stateDetails"}>
            <AccordionHeader onClick={() => {handleOpen("stateDetails"); setSelectedMenuItem("State Details");}} className="border-b-0 p-1">
              <ListItemPrefix className="pr-2"> {/* Added padding-right */}
                <HomeIcon className="h-5 w-5" />
              </ListItemPrefix>
              <Typography color="blue-gray" className="mr-auto font-normal text-lg">
                State Details
              </Typography>
            </AccordionHeader>
          </ListItem>
          {open === "stateDetails" && (
            <AccordionBody className="py-1 pl-3">
              <List className="p-0 space-y-1">
                <ListItem onClick={() => setSelectedMenuItem("Fairness Analysis")}>
                  Fairness Analysis
                </ListItem>
                <ListItem onClick={() => setSelectedMenuItem("Racial Analysis")}>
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
          <ListItem className="px-0 py-2" selected={open === "plans"}>
            <AccordionHeader onClick={() => handleOpen("plans")} className="border-b-0 p-1">
              <ListItemPrefix className="pr-1"> {/* Added padding-right */}
                <GlobeAmericasIcon className="h-5 w-5" />
              </ListItemPrefix>
              <Typography color="blue-gray" className="mr-auto font-normal text-lg">
                Plans
              </Typography>
            </AccordionHeader>
          </ListItem>
          {open === "plans" && (
            <AccordionBody className="py-1 pl-3">
              <List className="p-0 space-y-1">
                <ListItem onClick={() => setSelectedMenuItem("Select")}>Select</ListItem>
                <ListItem onClick={() => setSelectedMenuItem("Compute")}>Compute</ListItem>
                <ListItem onClick={() => setSelectedMenuItem("Upload")}>Upload</ListItem>
              </List>
            </AccordionBody>
          )}
        </Accordion>

        {/* MMD Analysis */}
        <ListItem className="p-1 py-2" onClick={() => setSelectedMenuItem("MMD Analysis")}>
          <ListItemPrefix className="pr-1"> {/* Added padding-right */}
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
