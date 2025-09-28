import * as React from "react";
import Svg, { Path } from "react-native-svg";

const ArrowLeftIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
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
      strokeWidth={1.5}
      d="M15 6s-6 4.419-6 6c0 1.581 6 6 6 6"
    />
  </Svg>
);

export default ArrowLeftIcon;
