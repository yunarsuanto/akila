import * as React from "react";
import Svg, { Path } from "react-native-svg";

const EmojiDazeIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
  <Svg
    width={width}
    height={height}
    fill="none"
    {...props}
  >
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={4}
      d="m32.5 48 8-6-8-6m32 12-8-6 8-6m0 29-5.332-4-5.336 4-5.332-4-5.332 4-5.336-4-5.332 4"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={4}
      d="M84.5 48a36.001 36.001 0 1 1-72.002 0A36.001 36.001 0 0 1 84.5 48Z"
    />
  </Svg>
);

export default EmojiDazeIcon;
