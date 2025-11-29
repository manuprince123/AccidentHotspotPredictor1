import { useState } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";
import { Download, FileText, Filter, Printer } from "lucide-react";

const MOCK_REPORTS = [
  { id: "RPT-2023-001", title: "Annual Traffic Safety Audit 2023", date: "Jan 15, 2024", type: "PDF", size: "2.4 MB" },
  { id: "RPT-2023-Q4", title: "Q4 Accident Analysis Report", date: "Jan 02, 2024", type: "PDF", size: "1.8 MB" },
  { id: "RPT-HOTSPOT-A", title: "High Risk Zones - Sector A", date: "Dec 20, 2023", type: "Excel", size: "856 KB" },
  { id: "RPT-INTERVENTION", title: "Intervention Impact Assessment", date: "Dec 05, 2023", type: "PDF", size: "3.1 MB" },
  { id: "RPT-RAW-DATA", title: "Raw Accident Data Export (Nov)", date: "Dec 01, 2023", type: "CSV", size: "4.2 MB" },
];

const INCIDENT_DATA = [
  { month: 'Jan', accidents: 65, fatalities: 4 },
  { month: 'Feb', accidents: 59, fatalities: 3 },
  { month: 'Mar', accidents: 80, fatalities: 7 },
  { month: 'Apr', accidents: 81, fatalities: 5 },
  { month: 'May', accidents: 56, fatalities: 2 },
  { month: 'Jun', accidents: 55, fatalities: 3 },
  { month: 'Jul', accidents: 40, fatalities: 1 },
];

export default function Reports() {
  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 space-y-8">
          
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground flex items-center gap-3">
                <FileText className="text-primary" size={32} />
                Safety Reports
              </h1>
              <p className="text-muted-foreground mt-1">
                Generate, view, and download detailed traffic safety analysis.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Filter size={16} />
                Filter
              </Button>
              <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <Printer size={16} />
                Print Summary
              </Button>
            </div>
          </div>

          {/* Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Accident Trend Analysis</CardTitle>
                <CardDescription>Monthly accident frequency vs fatalities</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={INCIDENT_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="accidents" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} name="Total Accidents" />
                    <Line type="monotone" dataKey="fatalities" stroke="hsl(var(--destructive))" strokeWidth={2} name="Fatalities" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Generate Custom Report</CardTitle>
                <CardDescription>Select parameters to generate a new report.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <span className="text-sm font-medium">Report Type</span>
                  <Select defaultValue="summary">
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="summary">Executive Summary</SelectItem>
                      <SelectItem value="detailed">Detailed Incident Log</SelectItem>
                      <SelectItem value="hotspot">Hotspot Analysis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <span className="text-sm font-medium">Time Period</span>
                  <Select defaultValue="month">
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="week">Last 7 Days</SelectItem>
                      <SelectItem value="month">Last 30 Days</SelectItem>
                      <SelectItem value="quarter">Last Quarter</SelectItem>
                      <SelectItem value="year">Last Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="pt-4">
                  <Button className="w-full gap-2">
                    <FileText size={16} />
                    Generate Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Reports Table */}
          <Card>
            <CardHeader>
              <CardTitle>Available Reports</CardTitle>
              <CardDescription>Recently generated documents available for download.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Date Generated</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_REPORTS.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 bg-muted rounded flex items-center justify-center text-primary">
                            <FileText size={16} />
                          </div>
                          <div>
                            {report.title}
                            <div className="text-xs text-muted-foreground font-normal md:hidden">{report.id}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{report.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-muted/50">
                          {report.type}
                        </Badge>
                      </TableCell>
                      <TableCell>{report.size}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-primary">
                          <Download size={16} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
