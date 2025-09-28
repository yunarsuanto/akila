import * as React from "react";
import Svg, { Path } from "react-native-svg";

const UploadIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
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
      d="M6.75 16.5c-6.75.75-6-7.5 0-6.75C4.5 1.5 17.25 1.5 16.5 7.5c7.5-2.25 7.5 9.75.75 9m-9-3 3.75-3m0 0 3.75 3m-3.75-3v11.25"
    />
  </Svg>
);

export default UploadIcon;
