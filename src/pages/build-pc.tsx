import React from 'react';
import Layout from '@theme/Layout';
import PCBuilder from '@site/src/components/PCBuilder/PCBuilder';

export default function BuildPCPage() {
  return (
    <Layout
      title="Build PC"
      description="Công cụ xây dựng cấu hình PC"
    >
      <main>
        <PCBuilder />
      </main>
    </Layout>
  );
}