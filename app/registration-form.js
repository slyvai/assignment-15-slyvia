"use client";

import React from 'react';
import { Form, Input, Select, Button } from 'antd';

const { TextArea } = Input;
const { Option } = Select;

function ExtracurricularRegistrationForm() {
  function onFinish(values) {
    console.log('Registration Data:', values);
  }

  return (
    <div className=" flex items-center justify-center mt-10">
      <Form
        name="extracurricular_registration"
        layout="vertical"
        onFinish={onFinish}
        className="w-full max-w-md p-6 bg-white rounded-lg shadow-md"
      >
        <Form.Item
          label="Student Name"
          name="studentName"
          rules={[{ required: true, message: 'Please enter your name' }]}
        >
          <Input
            placeholder="Enter your full name"
            className="rounded-md border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </Form.Item>

        <Form.Item
          label="Grade"
          name="grade"
          rules={[{ required: true, message: 'Please select your grade' }]}
        >
          <Select
            placeholder="Select your grade"
            className="rounded-md border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          >
            <Option value="X">X</Option>
            <Option value="XI">XI</Option>
            <Option value="XII">XII</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Extracurricular Activity"
          name="activity"
          rules={[{ required: true, message: 'Please select an activity' }]}
        >
          <Select
            placeholder="Select an activity"
            className="rounded-md border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          >
            <Option value="Basketball">Basketball</Option>
            <Option value="Futsal">Futsal</Option>
            <Option value="Music">Music</Option>
            <Option value="Flag Raising Team">Flag Raising Team</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label= "Reason for Joining"
          name="reason"
          rules={[
            { required: true, message: 'Please enter your reason for joining' },
            { min: 10, message: 'Reason must be at least 10 characters' },
          ]}
        >
          <TextArea
            rows={4}
            placeholder="Describe your reason for joining"
            className="rounded-md border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            className="bg-blue-600 hover:bg-blue-700 border-none rounded-md font-semibold"
          >
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default ExtracurricularRegistrationForm;
