import { DynamicTable } from './components/DynamicTable';
import tableData from './data/data.json';
import schemaData from './data/table_schema.json';
import type { TableSchema } from './types/table.types';

function App() {
  return (
    <div className='min-h-screen bg-background py-4 md:py-10 px-2 sm:px-4 md:px-6 lg:px-8'>
      <div className='max-w-[1600px] mx-auto w-full'>
        <DynamicTable data={tableData} schema={schemaData as TableSchema} />
      </div>
    </div>
  );
}

export default App;
