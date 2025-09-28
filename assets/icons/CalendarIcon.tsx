import * as React from "react";
import Svg, { Path } from "react-native-svg";

const CalendarIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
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
      strokeWidth={1.5}
      d="M7 4V2.5M17 4V2.5"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m9 14.5 1.5-1.5v4"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M21.5 9H10.75M2 9h3.875M13 16v-2a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0Z"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M14 22h-4c-3.771 0-5.657 0-6.828-1.172C2.001 19.656 2 17.771 2 14v-2c0-3.771 0-5.657 1.172-6.828C4.344 4.001 6.229 4 10 4h4c3.771 0 5.657 0 6.828 1.172C21.999 6.344 22 8.229 22 12v2c0 3.771 0 5.657-1.172 6.828-.653.654-1.528.943-2.828 1.07"
    />
  </Svg>
);

export default CalendarIcon;
