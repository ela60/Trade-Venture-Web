import NotificationButton from "@/components/settings/NotificationButton";
import React, { useState } from "react";

export default {
  title: "settings/NotificationButton",
  component: NotificationButton,
  argTypes: {
    isOn: {
      control: "boolean",
      description: "Controls whether the notification is on or off.",
      defaultValue: false,
    },
  },
};

const Template = (args) => {
  const [isOn, setIsOn] = useState(args.isOn);

  return (
    <NotificationButton
      isOn={isOn}
      toggleNotification={() => {
        setIsOn((prev) => !prev);
        args.isOn = !isOn;
      }}
    />
  );
};

export const ToggleNotification = Template.bind({});
ToggleNotification.args = {
  isOn: false,
};
