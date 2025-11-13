import InputField from "@/components/settings/InputField";
import React from "react";

export default {
  title: "settings/InputField",
  component: InputField,
  argTypes: {
    id: {
      control: "text",
      description: "The unique identifier for the input field.",
      defaultValue: "name",
    },
    label: {
      control: "text",
      description: "The label displayed above the input field.",
      defaultValue: "Full Name",
    },
    type: {
      control: {
        type: "select",
        options: ["text", "password", "email", "number"], // Predefined options
      },
      description: "The type of the input field.",
      defaultValue: "text",
    },
    placeholder: {
      control: "text",
      description: "The placeholder text inside the input field.",
      defaultValue: "Enter your full name",
    },
  },
};

const Template = (args) => <InputField {...args} />;

export const DefaultInput = Template.bind({});
DefaultInput.args = {
  id: "name",
  label: "Full Name",
  type: "text",
  placeholder: "Enter your full name",
};

export const PasswordInput = Template.bind({});
PasswordInput.args = {
  id: "password",
  label: "Password",
  type: "password",
  placeholder: "Enter your password",
};
