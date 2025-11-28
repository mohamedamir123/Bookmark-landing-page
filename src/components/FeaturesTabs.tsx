import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import TabOne from "./Tabs/TabOne";
import TabTwo from "./Tabs/TabTwo";
import TabThree from "./Tabs/TabThree";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function FeaturesTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%", margin: "auto" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider"}}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          centered
          TabIndicatorProps={{style: { backgroundColor: "hsl(0, 94%, 66%)"}}}
          sx={{
            "& .MuiTabs-flexContainer": {
              flexDirection: { xs: "column", md: "row" },
            },
            "& .MuiTab-root": {
            borderBottom: "1px solid #ddd !important",
            width: "100%",
          },
          "& .Mui-selected": {
            borderBottom: "2px solid hsl(0, 94%, 66%) !important",
            color: "hsl(0, 94%, 66%) !important",
          },
          "& .MuiTab-root:last-of-type:not(.Mui-selected)": {
              borderBottom: "1px solid #ddd !important",
              color: "black !important",
            },
          }}
        >
          <Tab className="text-black/50! hover:text-(--primary-red)!" label="Simple Bookmarking" {...a11yProps(0)} />
          <Tab className="text-black/50! hover:text-(--primary-red)!" label="Speedy Searching" {...a11yProps(1)} />
          <Tab className="text-black/50! hover:text-(--primary-red)!" label="Easy Sharing" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <Box>
        <CustomTabPanel value={value} index={0}>
          <TabOne/>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <TabTwo/>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <TabThree/>
        </CustomTabPanel>
      </Box>
    </Box>
  );
}
