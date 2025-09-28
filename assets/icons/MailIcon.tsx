import * as React from "react";
import Svg, { Path } from "react-native-svg";

const MailIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
  <Svg
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      fill={color}
      d="M21.333 4H2.667a1.333 1.333 0 0 0-1.334 1.333v13.334A1.333 1.333 0 0 0 2.667 20h18.666a1.334 1.334 0 0 0 1.334-1.333V5.333A1.334 1.334 0 0 0 21.333 4Zm-1.026 14.667H3.773L8.44 13.84l-.96-.927-4.813 4.98V6.347l8.286 8.246a1.333 1.333 0 0 0 1.88 0l8.5-8.453v11.667L16.427 12.9l-.94.94 4.82 4.827ZM3.54 5.333h16.713l-8.36 8.314L3.54 5.333Z"
    />
  </Svg>
);

export default MailIcon;
