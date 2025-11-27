import { DefaultFooter } from "@ant-design/pro-components";
import React from "react";

const Footer: React.FC = () => {
  return (
    <DefaultFooter
      copyright="咨询热线：4006-222-312"
      links={[
        {
          key: "Copyright © 2023-2024",
          title: "Copyright © 2023-2024",
          href: "",
          blankTarget: true,
        },
        {
          key: "星致云 版权所有",
          title: "星致云 版权所有",
          href: "",
          blankTarget: true,
        },
        {
          key: "粤ICP备09200185号",
          title: "粤ICP备09200185号",
          href: "",
          blankTarget: true,
        },
      ]}
    />
  );
};

export default Footer;
