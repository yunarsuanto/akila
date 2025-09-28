import * as React from "react";
import Svg, { Path } from "react-native-svg";

const ReportIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
  <Svg
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8.75 5.288h-2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5.697m6.303-7v4h4m-4-7v-4a2 2 0 0 0-2-2h-2"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8.75 11.289h4m-4 4h3m-3-10a2 2 0 0 1 2-2h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-2-2Zm6 13a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z"
    />
  </Svg>
);

export default ReportIcon;
