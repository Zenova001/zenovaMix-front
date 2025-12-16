import {
  CopyOutlined,
  GlobalOutlined,
  MailOutlined,
  PhoneOutlined,
  ReloadOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import { PageHeader } from "@ant-design/pro-components";
import {
  Button,
  Card,
  Col,
  Descriptions,
  Divider,
  Form,
  Input,
  message,
  Row,
  Space,
  Spin,
  Typography,
} from "antd";
import React, { useEffect, useState } from "react";

// 定义系统设置数据类型
interface SystemSettings {
  companyName: string; // 公司名称
  companyAddress: string; // 公司地址
  companyPhone: string; // 联系电话
  companyEmail: string; // 企业邮箱
  companyWebsite: string; // 官网地址
  businessLicense: string; // 营业执照编号
}

// 模拟API请求函数
const api = {
  // 获取系统设置
  getSystemSettings: async (): Promise<SystemSettings> => {
    // 模拟接口延迟
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      companyName: "XX科技有限公司",
      companyAddress: "北京市朝阳区XX大厦10层",
      companyPhone: "010-12345678",
      companyEmail: "contact@xxtech.com",
      companyWebsite: "https://www.xxtech.com",
      businessLicense: "91110105MA00XXXXXX",
    };
  },

  // 保存系统设置
  saveSystemSettings: async (data: SystemSettings): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    // 模拟接口返回成功
    return true;
  },
};

const SystemSettings: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(true);
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);

  // 初始化加载系统设置
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const settings = await api.getSystemSettings();
        form.setFieldsValue(settings);
      } catch (error) {
        message.error("加载系统设置失败，请刷新重试");
        console.error("加载设置失败:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [form]);

  // 重置表单
  const handleReset = () => {
    form.resetFields();
    message.info("表单已重置");
  };

  // 保存设置
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setSubmitLoading(true);

      const result = await api.saveSystemSettings(values);
      if (result) {
        message.success("系统设置保存成功！");
      } else {
        message.error("保存失败，请稍后重试");
      }
    } catch (error) {
      message.error("表单验证失败，请检查输入内容");
      console.error("保存设置失败:", error);
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px", background: "#f5f5f5", minHeight: "100vh" }}>
      {/* 页面头部 */}
      <PageHeader
        title="系统设置"
        subTitle="配置企业基础信息和系统参数"
        style={{ marginBottom: 24, background: "#fff", padding: "24px" }}
      />

      <Spin spinning={loading} tip="加载中...">
        <Row gutter={[24, 24]}>
          {/* 企业基础信息卡片 */}
          <Col xs={24}>
            <Card
              title="企业基础信息"
              extra={<CopyOutlined style={{ color: "#1890ff" }} />}
            >
              <Form
                form={form}
                layout="vertical"
                labelCol={{ span: 4 }}
                wrapperCol={{ span: 20 }}
              >
                {/* 公司名称 */}
                <Form.Item
                  name="companyName"
                  label="公司名称"
                  rules={[
                    { required: true, message: "请输入公司名称" },
                    { max: 100, message: "公司名称长度不能超过100个字符" },
                  ]}
                >
                  <Input
                    placeholder="请输入公司名称"
                    maxLength={100}
                    prefix={
                      <GlobalOutlined style={{ color: "rgba(0,0,0,.45)" }} />
                    }
                  />
                </Form.Item>

                <Divider />

                {/* 企业联系方式 */}
                <Typography.Title level={5} style={{ marginBottom: 16 }}>
                  企业联系方式
                </Typography.Title>

                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      name="companyPhone"
                      label="联系电话"
                      rules={[
                        { required: true, message: "请输入联系电话" },
                        {
                          pattern: /^[\d\-\+\(\) ]{7,20}$/,
                          message: "请输入有效的联系电话",
                        },
                      ]}
                    >
                      <Input
                        placeholder="请输入联系电话"
                        prefix={
                          <PhoneOutlined style={{ color: "rgba(0,0,0,.45)" }} />
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      name="companyEmail"
                      label="企业邮箱"
                      rules={[
                        { required: true, message: "请输入企业邮箱" },
                        { type: "email", message: "请输入有效的邮箱地址" },
                      ]}
                    >
                      <Input
                        placeholder="请输入企业邮箱"
                        prefix={
                          <MailOutlined style={{ color: "rgba(0,0,0,.45)" }} />
                        }
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name="companyWebsite"
                  label="官网地址"
                  rules={[
                    { required: true, message: "请输入官网地址" },
                    { type: "url", message: "请输入有效的网址" },
                  ]}
                >
                  <Input
                    placeholder="请输入官网地址"
                    prefix={
                      <GlobalOutlined style={{ color: "rgba(0,0,0,.45)" }} />
                    }
                  />
                </Form.Item>

                <Divider />

                {/* 企业资质信息 */}
                <Typography.Title level={5} style={{ marginBottom: 16 }}>
                  企业资质信息
                </Typography.Title>

                <Form.Item
                  name="companyAddress"
                  label="公司地址"
                  rules={[
                    { required: true, message: "请输入公司地址" },
                    { max: 200, message: "公司地址长度不能超过200个字符" },
                  ]}
                >
                  <Input.TextArea
                    placeholder="请输入公司详细地址"
                    rows={3}
                    maxLength={200}
                  />
                </Form.Item>

                <Form.Item
                  name="businessLicense"
                  label="营业执照编号"
                  rules={[
                    { required: true, message: "请输入营业执照编号" },
                    { max: 50, message: "营业执照编号长度不能超过50个字符" },
                  ]}
                >
                  <Input placeholder="请输入营业执照编号" maxLength={50} />
                </Form.Item>

                {/* 操作按钮 */}
                <Form.Item wrapperCol={{ offset: 4, span: 20 }}>
                  <Space>
                    <Button
                      type="primary"
                      onClick={handleSave}
                      loading={submitLoading}
                      icon={<SaveOutlined />}
                    >
                      保存设置
                    </Button>
                    <Button onClick={handleReset} icon={<ReloadOutlined />}>
                      重置
                    </Button>
                  </Space>
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* 当前配置信息展示卡片 */}
          <Col xs={24}>
            <Card
              title="当前配置信息"
              bordered={true}
              style={{ marginTop: 16 }}
            >
              <Descriptions
                column={{ xs: 1, sm: 2, lg: 3 }}
                bordered
                size="middle"
              >
                <Descriptions.Item label="公司名称" span={3}>
                  {form.getFieldValue("companyName") || "-"}
                </Descriptions.Item>
                <Descriptions.Item label="联系电话">
                  {form.getFieldValue("companyPhone") || "-"}
                </Descriptions.Item>
                <Descriptions.Item label="企业邮箱">
                  {form.getFieldValue("companyEmail") || "-"}
                </Descriptions.Item>
                <Descriptions.Item label="官网地址">
                  {form.getFieldValue("companyWebsite") || "-"}
                </Descriptions.Item>
                <Descriptions.Item label="公司地址" span={3}>
                  {form.getFieldValue("companyAddress") || "-"}
                </Descriptions.Item>
                <Descriptions.Item label="营业执照编号" span={3}>
                  {form.getFieldValue("businessLicense") || "-"}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </Col>
        </Row>
      </Spin>
    </div>
  );
};

export default SystemSettings;
