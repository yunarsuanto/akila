import * as React from "react";
import Svg, { Path } from "react-native-svg";

const ClassroomIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
  <Svg
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      fill={color}
      d="M23 2H1a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h22a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Zm-1 18h-2v-1h-5v1H2V4h20v16ZM10.29 9.71a1.71 1.71 0 0 1 3.42 0c0 .95-.76 1.72-1.71 1.72s-1.71-.77-1.71-1.72Zm-4.58 1.58a1.29 1.29 0 0 1 2.58 0c0 .71-.58 1.28-1.29 1.28-.71 0-1.29-.57-1.29-1.28Zm10 0a1.29 1.29 0 0 1 2.58 0c0 .71-.58 1.28-1.29 1.28-.71 0-1.29-.57-1.29-1.28ZM20 15.14V16H4v-.86c0-.94 1.55-1.71 3-1.71.55 0 1.11.11 1.6.3.75-.69 2.1-1.16 3.4-1.16 1.3 0 2.65.47 3.4 1.16.49-.19 1.05-.3 1.6-.3 1.45 0 3 .77 3 1.71Z"
    />
  </Svg>
);

export default ClassroomIcon;
