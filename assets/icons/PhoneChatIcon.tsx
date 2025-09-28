import * as React from "react";
import Svg, { Path } from "react-native-svg";

const PhoneChatIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
  <Svg
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      fill={color}
      d="M8.625 1.5A2.625 2.625 0 0 0 6 4.125v15.75A2.626 2.626 0 0 0 8.625 22.5h.55l.457-1.5H8.625A1.125 1.125 0 0 1 7.5 19.875V4.125A1.125 1.125 0 0 1 8.625 3h6.75A1.125 1.125 0 0 1 16.5 4.125v4.908a8.4 8.4 0 0 1 1.5 0V4.125A2.625 2.625 0 0 0 15.375 1.5h-6.75ZM17.25 24a6.75 6.75 0 1 0-5.904-3.477l-.818 2.683a.614.614 0 0 0 .765.765l2.686-.816A6.75 6.75 0 0 0 17.25 24Zm-3.75-8.25a.75.75 0 0 1 .75-.75h6a.75.75 0 1 1 0 1.5h-6a.75.75 0 0 1-.75-.75Zm.75 3.75a.75.75 0 1 1 0-1.5h3a.75.75 0 1 1 0 1.5h-3Z"
    />
  </Svg>
);

export default PhoneChatIcon;
