import { Upload, Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

interface FileUploadProps {
  onUpload?: (file: File) => void;
  accept?: string;
}

export default function FileUpload({ onUpload, accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx' }: FileUploadProps) {
  return (
    <Upload
      beforeUpload={(file) => {
        onUpload?.(file);
        return false;
      }}
      accept={accept}
      maxCount={1}
    >
      <Button icon={<UploadOutlined />}>Upload Document</Button>
    </Upload>
  );
}
