import { FormRenderer } from '../../../components/form-renderer';
import { exampleSchema } from '../../../lib/example-schema';

export default function FormPage() {
  return (
    <main>
      <FormRenderer schema={exampleSchema} />
    </main>
  );
}
