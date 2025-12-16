import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FileUpload } from '@/components/upload/FileUpload';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { FileSpreadsheet, CheckCircle, Info } from 'lucide-react';

const requiredFields = [
  { field: 'Item Name / SKU', description: 'Unique identifier for the inventory item', required: true },
  { field: 'Category', description: 'Product category for grouping', required: true },
  { field: 'Quantity in Stock', description: 'Current quantity available', required: true },
  { field: 'Purchase Date', description: 'Date when item was purchased (YYYY-MM-DD)', required: true },
  { field: 'Last Sale Date', description: 'Date of most recent sale (YYYY-MM-DD)', required: true },
  { field: 'Purchase Cost', description: 'Cost per unit in INR', required: true },
  { field: 'Selling Price', description: 'Selling price per unit in INR', required: true },
  { field: 'Warehouse / Location', description: 'Storage location identifier', required: true },
];

const recentUploads = [
  { 
    filename: 'inventory_dec_2024.xlsx', 
    uploadedAt: '2024-12-10 14:30', 
    records: 1250, 
    status: 'processed' 
  },
  { 
    filename: 'inventory_nov_2024.csv', 
    uploadedAt: '2024-11-15 09:15', 
    records: 1180, 
    status: 'processed' 
  },
];

export default function Upload() {
  const handleUpload = async (file: File) => {
    // Simulate API call - in production this would send to your backend
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('File uploaded:', file.name);
  };

  return (
    <DashboardLayout title="Upload Data">
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upload Inventory Data</CardTitle>
              <CardDescription>
                Upload your inventory data in CSV or Excel format. The data will be sent to your backend for processing and classification.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FileUpload onUpload={handleUpload} />
            </CardContent>
          </Card>

          {/* Required Fields */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="h-5 w-5" />
                Required Fields
              </CardTitle>
              <CardDescription>
                Ensure your file contains these columns for accurate analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {requiredFields.map((field) => (
                  <div 
                    key={field.field} 
                    className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50"
                  >
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-sm">{field.field}</p>
                      <p className="text-xs text-muted-foreground">{field.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Uploads */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Uploads</CardTitle>
            <CardDescription>
              History of your inventory data uploads
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentUploads.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>File Name</TableHead>
                    <TableHead>Uploaded At</TableHead>
                    <TableHead className="text-right">Records</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentUploads.map((upload, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{upload.filename}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {upload.uploadedAt}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {upload.records.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-success">
                          {upload.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8">
                <FileSpreadsheet className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground">No uploads yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
