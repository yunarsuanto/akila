import * as React from "react";
import Svg, { Path } from "react-native-svg";

const GuardIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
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
      d="M11.998 2.5c-2.85 0-4.697 2.019-6.882 2.755-.888.3-1.333.449-1.512.66-.18.21-.233.519-.338 1.135-1.127 6.596 1.336 12.694 7.209 15.068.631.255.947.382 1.526.382.579 0 .896-.128 1.527-.383 5.873-2.373 8.333-8.471 7.206-15.067-.106-.616-.158-.925-.338-1.136-.18-.211-.624-.36-1.512-.659-2.186-.736-4.036-2.755-6.886-2.755Z"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m8.129 11.631 3.999-4.94c.313-.387.899-.146.899.368v3.824c0 .309.23.559.514.559h1.944c.442 0 .678.566.386.927l-3.999 4.94c-.313.387-.899.146-.899-.368v-3.824c0-.309-.23-.559-.514-.559H8.515c-.441 0-.677-.566-.385-.927"
    />
  </Svg>
);

export default GuardIcon;
