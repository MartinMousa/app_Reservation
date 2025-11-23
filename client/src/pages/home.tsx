import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertChildSchema, insertServantSchema, type Child, type Servant, type InsertChild, type InsertServant } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  DollarSign, 
  AlertCircle, 
  UserCog, 
  FileSpreadsheet, 
  Trash2, 
  Edit, 
  Snowflake,
  Star,
  Gift,
  Search,
  Filter,
  X
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function Home() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [classFilter, setClassFilter] = useState<string>("all");
  const [paymentFilter, setPaymentFilter] = useState<string>("all");
  const [parentFilter, setParentFilter] = useState<string>("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'child' | 'servant', id: string } | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Child | Servant | null>(null);

  const { data: children = [], isLoading: childrenLoading } = useQuery<Child[]>({
    queryKey: ['/api/children'],
  });

  const { data: servants = [], isLoading: servantsLoading } = useQuery<Servant[]>({
    queryKey: ['/api/servants'],
  });

  const childForm = useForm<InsertChild>({
    resolver: zodResolver(insertChildSchema),
    defaultValues: {
      childName: "",
      classLevel: "ثانية",
      childPayment: 0,
      isPaid: false,
      hasParent: false,
      parentName: "",
      parentPayment: 0,
    },
  });

  const servantForm = useForm<InsertServant>({
    resolver: zodResolver(insertServantSchema),
    defaultValues: {
      servantName: "",
      payment: 0,
      isPaid: false,
    },
  });

  const editChildForm = useForm<InsertChild>({
    resolver: zodResolver(insertChildSchema),
  });

  const editServantForm = useForm<InsertServant>({
    resolver: zodResolver(insertServantSchema),
  });

  const createChildMutation = useMutation({
    mutationFn: async (data: InsertChild) => {
      return await apiRequest('POST', '/api/children', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/children'] });
      childForm.reset();
      toast({
        title: "تم التسجيل بنجاح",
        description: "تم إضافة بيانات الطفل",
        testId: "toast-create-child-success",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التسجيل",
        variant: "destructive",
        testId: "toast-create-child-error",
      });
    },
  });

  const createServantMutation = useMutation({
    mutationFn: async (data: InsertServant) => {
      return await apiRequest('POST', '/api/servants', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/servants'] });
      servantForm.reset();
      toast({
        title: "تم التسجيل بنجاح",
        description: "تم إضافة بيانات الخادم",
        testId: "toast-create-servant-success",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التسجيل",
        variant: "destructive",
        testId: "toast-create-servant-error",
      });
    },
  });

  const updateChildMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: InsertChild }) => {
      return await apiRequest('PATCH', `/api/children/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/children'] });
      setEditDialogOpen(false);
      setEditTarget(null);
      toast({
        title: "تم التحديث",
        description: "تم تحديث البيانات بنجاح",
        testId: "toast-update-child-success",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التحديث",
        variant: "destructive",
        testId: "toast-update-child-error",
      });
    },
  });

  const updateServantMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: InsertServant }) => {
      return await apiRequest('PATCH', `/api/servants/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/servants'] });
      setEditDialogOpen(false);
      setEditTarget(null);
      toast({
        title: "تم التحديث",
        description: "تم تحديث البيانات بنجاح",
        testId: "toast-update-servant-success",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التحديث",
        variant: "destructive",
        testId: "toast-update-servant-error",
      });
    },
  });

  const deleteChildMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest('DELETE', `/api/children/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/children'] });
      toast({
        title: "تم الحذف",
        description: "تم حذف البيانات بنجاح",
        testId: "toast-delete-child-success",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء الحذف",
        variant: "destructive",
        testId: "toast-delete-child-error",
      });
    },
  });

  const deleteServantMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest('DELETE', `/api/servants/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/servants'] });
      toast({
        title: "تم الحذف",
        description: "تم حذف البيانات بنجاح",
        testId: "toast-delete-servant-success",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء الحذف",
        variant: "destructive",
        testId: "toast-delete-servant-error",
      });
    },
  });

  const handleDelete = () => {
    if (deleteTarget) {
      if (deleteTarget.type === 'child') {
        deleteChildMutation.mutate(deleteTarget.id);
      } else {
        deleteServantMutation.mutate(deleteTarget.id);
      }
      setDeleteDialogOpen(false);
      setDeleteTarget(null);
    }
  };

  const handleEdit = (item: Child | Servant, type: 'child' | 'servant') => {
    setEditTarget(item);
    if (type === 'child') {
      const child = item as Child;
      editChildForm.reset({
        childName: child.childName,
        classLevel: child.classLevel as "ثانية" | "ثالثة ورابعة" | "خامسة وسادسة",
        childPayment: child.childPayment,
        isPaid: child.isPaid,
        hasParent: child.hasParent,
        parentName: child.parentName || "",
        parentPayment: child.parentPayment || 0,
      });
    } else {
      const servant = item as Servant;
      editServantForm.reset({
        servantName: servant.servantName,
        payment: servant.payment,
        isPaid: servant.isPaid,
      });
    }
    setEditDialogOpen(true);
  };

  const handleEditSubmit = () => {
    if (!editTarget) return;
    
    if ('childName' in editTarget) {
      editChildForm.handleSubmit((data) => {
        updateChildMutation.mutate({ id: editTarget.id, data });
      })();
    } else {
      editServantForm.handleSubmit((data) => {
        updateServantMutation.mutate({ id: editTarget.id, data });
      })();
    }
  };

  const filteredChildren = children.filter(child => {
    const matchesSearch = child.childName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (child.parentName && child.parentName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesClass = classFilter === "all" || child.classLevel === classFilter;
    const matchesPayment = paymentFilter === "all" || 
      (paymentFilter === "paid" && child.isPaid) ||
      (paymentFilter === "unpaid" && !child.isPaid);
    const matchesParent = parentFilter === "all" ||
      (parentFilter === "with" && child.hasParent) ||
      (parentFilter === "without" && !child.hasParent);
    
    return matchesSearch && matchesClass && matchesPayment && matchesParent;
  });

  const filteredServants = servants.filter(servant => {
    return servant.servantName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalChildren = children.length;
  const totalServants = servants.length;
  const totalChildrenPayments = children.reduce((sum, child) => {
    const childPay = child.isPaid ? child.childPayment : 0;
    const parentPay = child.hasParent && child.isPaid ? (child.parentPayment || 0) : 0;
    return sum + childPay + parentPay;
  }, 0);
  const totalServantsPayments = servants.reduce((sum, servant) => sum + (servant.isPaid ? servant.payment : 0), 0);
  const pendingPayments = children.filter(c => !c.isPaid).length + servants.filter(s => !s.isPaid).length;

  const exportToExcel = async () => {
    try {
      const XLSX = await import('xlsx');
      
      const childrenData = children.map(child => ({
        'اسم الطفل': child.childName,
        'الفصل': child.classLevel,
        'المبلغ': child.childPayment,
        'حالة الدفع': child.isPaid ? 'مدفوع' : 'غير مدفوع',
        'مع أحد الوالدين': child.hasParent ? 'نعم' : 'لا',
        'اسم المرافق': child.parentName || '-',
        'مبلغ المرافق': child.parentPayment || 0,
      }));

      const servantsData = servants.map(servant => ({
        'اسم الخادم': servant.servantName,
        'المبلغ': servant.payment,
        'حالة الدفع': servant.isPaid ? 'مدفوع' : 'غير مدفوع',
      }));

      const wb = XLSX.utils.book_new();
      const ws1 = XLSX.utils.json_to_sheet(childrenData);
      const ws2 = XLSX.utils.json_to_sheet(servantsData);
      
      XLSX.utils.book_append_sheet(wb, ws1, "الأطفال");
      XLSX.utils.book_append_sheet(wb, ws2, "الخدام");
      
      XLSX.writeFile(wb, `حجوزات_حفل_الكريسماس_${new Date().toLocaleDateString('ar-EG')}.xlsx`);
      
      toast({
        title: "تم التصدير بنجاح",
        description: "تم تصدير البيانات إلى ملف Excel",
        testId: "toast-export-success",
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التصدير",
        variant: "destructive",
        testId: "toast-export-error",
      });
    }
  };

  const activeFiltersCount = [classFilter, paymentFilter, parentFilter].filter(f => f !== "all").length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-background to-green-50">
      <header className="sticky top-0 z-50 bg-gradient-to-r from-primary/95 to-chart-2/95 backdrop-blur-sm border-b border-primary-border shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Snowflake className="w-6 h-6 text-primary-foreground animate-pulse" />
                <Gift className="w-7 h-7 text-primary-foreground" />
                <Star className="w-5 h-5 text-primary-foreground animate-pulse" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-primary-foreground">
                إدارة حجوزات حفل الكريسماس
              </h1>
            </div>
            <Button 
              onClick={exportToExcel}
              variant="secondary"
              size="default"
              className="gap-2"
              data-testid="button-export-excel"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span className="hidden sm:inline">تصدير Excel</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <Card className="hover-elevate" data-testid="card-stat-children">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                إجمالي الأطفال
              </CardTitle>
              <Users className="w-5 h-5 text-primary" />
            </CardHeader>
            <CardContent>
              {childrenLoading ? (
                <Skeleton className="h-10 w-20" />
              ) : (
                <div className="text-3xl font-bold text-foreground" data-testid="text-total-children">{totalChildren}</div>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                طفل مسجل
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-stat-payments">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                إجمالي المدفوعات
              </CardTitle>
              <DollarSign className="w-5 h-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              {childrenLoading || servantsLoading ? (
                <Skeleton className="h-10 w-24" />
              ) : (
                <div className="text-3xl font-bold text-foreground" data-testid="text-total-payments">
                  {totalChildrenPayments + totalServantsPayments} ج.م
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                مبلغ مدفوع
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-stat-pending">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                مدفوعات معلقة
              </CardTitle>
              <AlertCircle className="w-5 h-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              {childrenLoading || servantsLoading ? (
                <Skeleton className="h-10 w-20" />
              ) : (
                <div className="text-3xl font-bold text-foreground" data-testid="text-pending-payments">{pendingPayments}</div>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                حجز غير مدفوع
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-stat-servants">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                إجمالي الخدام
              </CardTitle>
              <UserCog className="w-5 h-5 text-chart-4" />
            </CardHeader>
            <CardContent>
              {servantsLoading ? (
                <Skeleton className="h-10 w-20" />
              ) : (
                <div className="text-3xl font-bold text-foreground" data-testid="text-total-servants">{totalServants}</div>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                خادم مسجل
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="children" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="children" data-testid="tab-children">
              تسجيل الأطفال
            </TabsTrigger>
            <TabsTrigger value="servants" data-testid="tab-servants">
              تسجيل الخدام
            </TabsTrigger>
          </TabsList>

          <TabsContent value="children" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">تسجيل طفل جديد</CardTitle>
                <CardDescription>أدخل بيانات الطفل والمرافق إن وُجد</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...childForm}>
                  <form onSubmit={childForm.handleSubmit((data) => createChildMutation.mutate(data))} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={childForm.control}
                        name="childName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>اسم الطفل *</FormLabel>
                            <FormControl>
                              <Input placeholder="اسم الطفل" {...field} data-testid="input-child-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={childForm.control}
                        name="classLevel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>الفصل *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-class-level">
                                  <SelectValue placeholder="اختر الفصل" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="ثانية">ثانية</SelectItem>
                                <SelectItem value="ثالثة ورابعة">ثالثة ورابعة</SelectItem>
                                <SelectItem value="خامسة وسادسة">خامسة وسادسة</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={childForm.control}
                        name="childPayment"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>المبلغ المطلوب *</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="0" 
                                {...field} 
                                onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                                data-testid="input-child-payment"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={childForm.control}
                        name="isPaid"
                        render={({ field }) => (
                          <FormItem className="flex items-center justify-between gap-2 space-y-0 rounded-md border border-input p-4">
                            <div className="space-y-0.5">
                              <FormLabel className="text-base">حالة الدفع</FormLabel>
                              <p className="text-sm text-muted-foreground">
                                هل تم الدفع؟
                              </p>
                            </div>
                            <FormControl>
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                data-testid="switch-child-paid"
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={childForm.control}
                      name="hasParent"
                      render={({ field }) => (
                        <FormItem className="flex items-center justify-between gap-2 space-y-0 rounded-md border border-input p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">مرافقة الأهل</FormLabel>
                            <p className="text-sm text-muted-foreground">
                              هل سيحضر أحد الوالدين؟
                            </p>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-has-parent"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    {childForm.watch("hasParent") && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-md bg-accent/50 border border-accent-border">
                        <FormField
                          control={childForm.control}
                          name="parentName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>اسم المرافق</FormLabel>
                              <FormControl>
                                <Input placeholder="اسم الأم أو الأب" {...field} data-testid="input-parent-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={childForm.control}
                          name="parentPayment"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>مبلغ المرافق</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="0" 
                                  {...field} 
                                  onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                                  data-testid="input-parent-payment"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={createChildMutation.isPending}
                      data-testid="button-submit-child"
                    >
                      {createChildMutation.isPending ? "جاري الحفظ..." : "تسجيل الطفل"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl">قائمة الأطفال المسجلين</CardTitle>
                    <CardDescription>جميع الحجوزات المسجلة</CardDescription>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="بحث..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10 w-full sm:w-64"
                        data-testid="input-search"
                      />
                    </div>
                    {activeFiltersCount > 0 && (
                      <Badge variant="secondary" className="gap-1" data-testid="badge-active-filters">
                        <Filter className="w-3 h-3" />
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="space-y-4 mt-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">الفصل</Label>
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant={classFilter === "all" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setClassFilter("all")}
                        data-testid="chip-filter-class-all"
                      >
                        جميع الفصول
                      </Badge>
                      <Badge
                        variant={classFilter === "ثانية" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setClassFilter("ثانية")}
                        data-testid="chip-filter-class-second"
                      >
                        ثانية
                      </Badge>
                      <Badge
                        variant={classFilter === "ثالثة ورابعة" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setClassFilter("ثالثة ورابعة")}
                        data-testid="chip-filter-class-third-fourth"
                      >
                        ثالثة ورابعة
                      </Badge>
                      <Badge
                        variant={classFilter === "خامسة وسادسة" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setClassFilter("خامسة وسادسة")}
                        data-testid="chip-filter-class-fifth-sixth"
                      >
                        خامسة وسادسة
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">حالة الدفع</Label>
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant={paymentFilter === "all" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setPaymentFilter("all")}
                        data-testid="chip-filter-payment-all"
                      >
                        الكل
                      </Badge>
                      <Badge
                        variant={paymentFilter === "paid" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2 bg-chart-2"
                        onClick={() => setPaymentFilter("paid")}
                        data-testid="chip-filter-payment-paid"
                      >
                        مدفوع
                      </Badge>
                      <Badge
                        variant={paymentFilter === "unpaid" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setPaymentFilter("unpaid")}
                        data-testid="chip-filter-payment-unpaid"
                      >
                        غير مدفوع
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">المرافقة</Label>
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant={parentFilter === "all" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setParentFilter("all")}
                        data-testid="chip-filter-parent-all"
                      >
                        الكل
                      </Badge>
                      <Badge
                        variant={parentFilter === "with" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setParentFilter("with")}
                        data-testid="chip-filter-parent-with"
                      >
                        مع مرافق
                      </Badge>
                      <Badge
                        variant={parentFilter === "without" ? "default" : "outline"}
                        className="cursor-pointer hover-elevate active-elevate-2"
                        onClick={() => setParentFilter("without")}
                        data-testid="chip-filter-parent-without"
                      >
                        بدون مرافق
                      </Badge>
                    </div>
                  </div>
                </div>

                {activeFiltersCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setClassFilter("all");
                      setPaymentFilter("all");
                      setParentFilter("all");
                      setSearchTerm("");
                    }}
                    className="mt-4 gap-2"
                    data-testid="button-clear-filters"
                  >
                    <X className="w-4 h-4" />
                    مسح الفلاتر
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {childrenLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map(i => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : filteredChildren.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium text-muted-foreground">لا توجد بيانات</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {searchTerm || activeFiltersCount > 0 ? "لا توجد نتائج تطابق البحث" : "ابدأ بتسجيل أول طفل"}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-md border border-border">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="text-right font-semibold">اسم الطفل</TableHead>
                          <TableHead className="text-right font-semibold">الفصل</TableHead>
                          <TableHead className="text-right font-semibold">المبلغ</TableHead>
                          <TableHead className="text-right font-semibold">الحالة</TableHead>
                          <TableHead className="text-right font-semibold">المرافق</TableHead>
                          <TableHead className="text-right font-semibold">مبلغ المرافق</TableHead>
                          <TableHead className="text-center font-semibold">الإجراءات</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredChildren.map((child) => (
                          <TableRow key={child.id} className="hover-elevate" data-testid={`row-child-${child.id}`}>
                            <TableCell className="font-medium" data-testid={`text-child-name-${child.id}`}>
                              {child.childName}
                            </TableCell>
                            <TableCell data-testid={`text-child-class-${child.id}`}>
                              <Badge variant="outline" data-testid={`badge-child-class-${child.id}`}>{child.classLevel}</Badge>
                            </TableCell>
                            <TableCell data-testid={`text-child-payment-${child.id}`}>{child.childPayment} ج.م</TableCell>
                            <TableCell data-testid={`text-child-status-${child.id}`}>
                              <Badge variant={child.isPaid ? "default" : "secondary"} className={child.isPaid ? "bg-chart-2" : ""} data-testid={`badge-child-status-${child.id}`}>
                                {child.isPaid ? "مدفوع" : "غير مدفوع"}
                              </Badge>
                            </TableCell>
                            <TableCell data-testid={`text-child-parent-${child.id}`}>
                              {child.hasParent ? child.parentName || "نعم" : "لا"}
                            </TableCell>
                            <TableCell data-testid={`text-child-parent-payment-${child.id}`}>
                              {child.hasParent ? `${child.parentPayment || 0} ج.م` : "-"}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleEdit(child, 'child')}
                                  data-testid={`button-edit-child-${child.id}`}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    setDeleteTarget({ type: 'child', id: child.id });
                                    setDeleteDialogOpen(true);
                                  }}
                                  data-testid={`button-delete-child-${child.id}`}
                                >
                                  <Trash2 className="w-4 h-4 text-destructive" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="servants" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">تسجيل خادم جديد</CardTitle>
                <CardDescription>أدخل بيانات الخادم</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...servantForm}>
                  <form onSubmit={servantForm.handleSubmit((data) => createServantMutation.mutate(data))} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={servantForm.control}
                        name="servantName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>اسم الخادم *</FormLabel>
                            <FormControl>
                              <Input placeholder="اسم الخادم" {...field} data-testid="input-servant-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={servantForm.control}
                        name="payment"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>المبلغ المطلوب *</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="0" 
                                {...field} 
                                onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                                data-testid="input-servant-payment"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={servantForm.control}
                      name="isPaid"
                      render={({ field }) => (
                        <FormItem className="flex items-center justify-between gap-2 space-y-0 rounded-md border border-input p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">حالة الدفع</FormLabel>
                            <p className="text-sm text-muted-foreground">
                              هل تم الدفع؟
                            </p>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-servant-paid"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={createServantMutation.isPending}
                      data-testid="button-submit-servant"
                    >
                      {createServantMutation.isPending ? "جاري الحفظ..." : "تسجيل الخادم"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl">قائمة الخدام المسجلين</CardTitle>
                    <CardDescription>جميع الخدام المسجلين</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {servantsLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map(i => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : filteredServants.length === 0 ? (
                  <div className="text-center py-12">
                    <UserCog className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium text-muted-foreground">لا توجد بيانات</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {searchTerm ? "لا توجد نتائج تطابق البحث" : "ابدأ بتسجيل أول خادم"}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-md border border-border">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="text-right font-semibold">اسم الخادم</TableHead>
                          <TableHead className="text-right font-semibold">المبلغ</TableHead>
                          <TableHead className="text-right font-semibold">الحالة</TableHead>
                          <TableHead className="text-center font-semibold">الإجراءات</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredServants.map((servant) => (
                          <TableRow key={servant.id} className="hover-elevate" data-testid={`row-servant-${servant.id}`}>
                            <TableCell className="font-medium" data-testid={`text-servant-name-${servant.id}`}>
                              {servant.servantName}
                            </TableCell>
                            <TableCell data-testid={`text-servant-payment-${servant.id}`}>{servant.payment} ج.م</TableCell>
                            <TableCell data-testid={`text-servant-status-${servant.id}`}>
                              <Badge variant={servant.isPaid ? "default" : "secondary"} className={servant.isPaid ? "bg-chart-2" : ""} data-testid={`badge-servant-status-${servant.id}`}>
                                {servant.isPaid ? "مدفوع" : "غير مدفوع"}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleEdit(servant, 'servant')}
                                  data-testid={`button-edit-servant-${servant.id}`}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    setDeleteTarget({ type: 'servant', id: servant.id });
                                    setDeleteDialogOpen(true);
                                  }}
                                  data-testid={`button-delete-servant-${servant.id}`}
                                >
                                  <Trash2 className="w-4 h-4 text-destructive" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent data-testid="dialog-delete-confirmation">
          <AlertDialogHeader>
            <AlertDialogTitle data-testid="text-delete-title">هل أنت متأكد؟</AlertDialogTitle>
            <AlertDialogDescription data-testid="text-delete-description">
              لا يمكن التراجع عن هذا الإجراء. سيتم حذف البيانات نهائياً.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">إلغاء</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} data-testid="button-confirm-delete">
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-edit">
          <DialogHeader>
            <DialogTitle data-testid="text-edit-title">
              {editTarget && 'childName' in editTarget ? 'تعديل بيانات الطفل' : 'تعديل بيانات الخادم'}
            </DialogTitle>
          </DialogHeader>
          
          {editTarget && 'childName' in editTarget ? (
            <Form {...editChildForm}>
              <form onSubmit={(e) => { e.preventDefault(); handleEditSubmit(); }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={editChildForm.control}
                    name="childName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>اسم الطفل *</FormLabel>
                        <FormControl>
                          <Input placeholder="اسم الطفل" {...field} data-testid="input-edit-child-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={editChildForm.control}
                    name="classLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>الفصل *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-edit-class-level">
                              <SelectValue placeholder="اختر الفصل" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="ثانية">ثانية</SelectItem>
                            <SelectItem value="ثالثة ورابعة">ثالثة ورابعة</SelectItem>
                            <SelectItem value="خامسة وسادسة">خامسة وسادسة</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={editChildForm.control}
                    name="childPayment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>المبلغ المطلوب *</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="0" 
                            {...field} 
                            onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                            data-testid="input-edit-child-payment"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={editChildForm.control}
                    name="isPaid"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between gap-2 space-y-0 rounded-md border border-input p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">حالة الدفع</FormLabel>
                          <p className="text-sm text-muted-foreground">
                            هل تم الدفع؟
                          </p>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="switch-edit-child-paid"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={editChildForm.control}
                  name="hasParent"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between gap-2 space-y-0 rounded-md border border-input p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">مرافقة الأهل</FormLabel>
                        <p className="text-sm text-muted-foreground">
                          هل سيحضر أحد الوالدين؟
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-edit-has-parent"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {editChildForm.watch("hasParent") && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-md bg-accent/50 border border-accent-border">
                    <FormField
                      control={editChildForm.control}
                      name="parentName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>اسم المرافق</FormLabel>
                          <FormControl>
                            <Input placeholder="اسم الأم أو الأب" {...field} data-testid="input-edit-parent-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={editChildForm.control}
                      name="parentPayment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>مبلغ المرافق</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="0" 
                              {...field} 
                              onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                              data-testid="input-edit-parent-payment"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={updateChildMutation.isPending}
                  data-testid="button-update-child"
                >
                  {updateChildMutation.isPending ? "جاري الحفظ..." : "حفظ التعديلات"}
                </Button>
              </form>
            </Form>
          ) : editTarget ? (
            <Form {...editServantForm}>
              <form onSubmit={(e) => { e.preventDefault(); handleEditSubmit(); }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={editServantForm.control}
                    name="servantName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>اسم الخادم *</FormLabel>
                        <FormControl>
                          <Input placeholder="اسم الخادم" {...field} data-testid="input-edit-servant-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={editServantForm.control}
                    name="payment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>المبلغ المطلوب *</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="0" 
                            {...field} 
                            onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                            data-testid="input-edit-servant-payment"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={editServantForm.control}
                  name="isPaid"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between gap-2 space-y-0 rounded-md border border-input p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">حالة الدفع</FormLabel>
                        <p className="text-sm text-muted-foreground">
                          هل تم الدفع؟
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-edit-servant-paid"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={updateServantMutation.isPending}
                  data-testid="button-update-servant"
                >
                  {updateServantMutation.isPending ? "جاري الحفظ..." : "حفظ التعديلات"}
                </Button>
              </form>
            </Form>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
