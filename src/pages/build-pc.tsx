import React from 'react';
import {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import PCBuilder from '@site/src/components/PCBuilder/PCBuilder';

export default function BuildPCPage() {
  return (
    <Layout
      title={translate({id: 'pcBuilder.page.title', message: 'Build PC'})}
      description={translate({
        id: 'pcBuilder.page.description',
        message: 'Công cụ xây dựng cấu hình PC',
      })}
    >
      <main>
        <PCBuilder />
      </main>
    </Layout>
  );
}