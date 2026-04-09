import { 
  TrendingUp, 
  Users, 
  Package, 
  CreditCard,
  ArrowUpRight,
  MoreHorizontal
} from "lucide-react";

export const metadata = {
  title: "Admin Dashboard | Stiqr",
};

export default function AdminPage() {
  const stats = [
    { name: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: CreditCard },
    { name: 'Active Users', value: '2,350', change: '+15.2%', icon: Users },
    { name: 'Total Orders', value: '12,234', change: '+19.5%', icon: Package },
    { name: 'Conversion Rate', value: '3.24%', change: '+4.3%', icon: TrendingUp },
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'Sarah Jenkins', product: 'Abstract Matte Case', date: 'Just now', status: 'Processing', amount: '$29.99' },
    { id: '#ORD-002', customer: 'Michael Chen', product: 'Minimalist Wall Poster', date: '2 hours ago', status: 'Shipped', amount: '$45.00' },
    { id: '#ORD-003', customer: 'Emma Thompson', product: 'Privacy Temper Glass', date: '5 hours ago', status: 'Delivered', amount: '$19.99' },
    { id: '#ORD-004', customer: 'David Wilson', product: 'Neon Nights Phone Case', date: 'Yesterday', status: 'Shipped', amount: '$24.99' },
    { id: '#ORD-005', customer: 'Lisa Anderson', product: 'Geometric Art Poster', date: 'Yesterday', status: 'Processing', amount: '$55.00' },
  ];

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[1.6rem] font-bold tracking-tight text-[var(--text)]">Dashboard Overview</h1>
          <p className="text-[0.9rem] text-[var(--text-3)] mt-0.5">Welcome back, here's what's happening with your store today.</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-full bg-[#F26522] px-5 py-2.5 text-[0.85rem] font-bold text-white tracking-wide hover:bg-[#d95a1c] shadow-[0_4px_16px_var(--orange-glow)] transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#F26522] focus:ring-offset-2">
          Download Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="relative overflow-hidden rounded-[20px] bg-[var(--card-bg)] p-6 shadow-sm border border-[var(--border)] transition-all duration-300 hover:shadow-[var(--card-shadow)] hover:border-[var(--border-2)] hover:-translate-y-1">
              <div className="flex items-center justify-between mt-1">
                <p className="text-[0.85rem] font-semibold text-[var(--text-3)] tracking-tight">{stat.name}</p>
                <div className="p-2.5 bg-[var(--orange-tint)] rounded-xl">
                  <Icon className="w-5 h-5 text-[#F26522]" />
                </div>
              </div>
              <div className="flex items-baseline gap-2 mt-5">
                <p className="text-2xl font-black text-[var(--text)] tracking-tight">{stat.value}</p>
                <p className="text-xs font-bold text-emerald-500 dark:text-emerald-400 flex items-center bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded-md">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" />
                  {stat.change}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Orders - takes up 2 columns */}
        <div className="lg:col-span-2 rounded-[20px] bg-[var(--card-bg)] shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-none border border-[var(--border)] overflow-hidden hidden sm:block transition-colors duration-300">
          <div className="p-6 border-b border-[var(--border)] flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-[var(--text)]">Recent Orders</h2>
            <button className="text-[0.85rem] text-[var(--text-3)] hover:text-[#F26522] transition-colors font-semibold py-1 px-3 rounded-lg hover:bg-[var(--pill-bg)]">View all</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-[0.75rem] text-[var(--text-3)] bg-[var(--pill-bg)] uppercase font-bold tracking-wider">
                <tr>
                  <th scope="col" className="px-6 py-4 rounded-tl-lg">Order ID</th>
                  <th scope="col" className="px-6 py-4">Customer</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4 text-right rounded-tr-lg">Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, i) => (
                  <tr key={order.id} className="border-b border-[var(--border)] hover:bg-[var(--pill-bg)] transition-colors last:border-0">
                    <td className="px-6 py-4 font-semibold text-[var(--text)]">
                      {order.id}
                      <div className="text-[0.7rem] text-[var(--text-4)] font-medium mt-1 uppercase tracking-wide">{order.date}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-[var(--text)]">{order.customer}</div>
                      <div className="text-[0.75rem] text-[var(--text-3)] mt-0.5 max-w-[140px] truncate">{order.product}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-bold tracking-wide border uppercase ${
                        order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : 
                        order.status === 'Processing' ? 'bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20' : 
                        'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-black text-[var(--text)]">
                      {order.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Recent Orders version */}
        <div className="sm:hidden rounded-[20px] bg-[var(--card-bg)] shadow-sm border border-[var(--border)] p-5 space-y-4">
           <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
             <h2 className="text-lg font-bold tracking-tight text-[var(--text)]">Recent Orders</h2>
             <MoreHorizontal className="w-5 h-5 text-[var(--text-4)]" />
           </div>
           {recentOrders.slice(0,3).map(order => (
             <div key={order.id} className="flex justify-between items-center py-2.5 border-b border-[var(--border)] last:border-0">
               <div>
                  <p className="font-bold text-[var(--text)] text-[0.85rem]">{order.customer}</p>
                  <p className="text-[0.7rem] font-semibold text-[var(--text-3)] mt-0.5 uppercase tracking-wide">{order.status}</p>
               </div>
               <div className="text-right">
                  <p className="font-black text-[var(--text)] text-[0.9rem]">{order.amount}</p>
                  <p className="text-[0.7rem] font-medium text-[var(--text-4)] mt-0.5 uppercase tracking-wide">{order.date}</p>
               </div>
             </div>
           ))}
        </div>

        {/* Sales by Category / Trending */}
        <div className="rounded-[20px] bg-[var(--card-bg)] shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-none border border-[var(--border)] p-6 transition-colors duration-300 flex flex-col">
          <h2 className="text-lg font-bold tracking-tight text-[var(--text)] mb-6">Top Categories</h2>
          <div className="space-y-6 flex-1">
            <div>
              <div className="flex items-center justify-between text-[0.8rem] mb-2">
                <span className="font-bold text-[var(--text)] tracking-tight">Phone Cases</span>
                <span className="text-[var(--text-3)] font-medium">45%</span>
              </div>
              <div className="w-full bg-[var(--pill-bg)] rounded-full h-2.5 overflow-hidden">
                <div className="bg-[#F26522] h-full rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-[0.8rem] mb-2">
                <span className="font-bold text-[var(--text)] tracking-tight">Wall Posters</span>
                <span className="text-[var(--text-3)] font-medium">30%</span>
              </div>
              <div className="w-full bg-[var(--pill-bg)] rounded-full h-2.5 overflow-hidden">
                <div className="bg-[#F26522] h-full rounded-full opacity-80" style={{ width: '30%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-[0.8rem] mb-2">
                <span className="font-bold text-[var(--text)] tracking-tight">Screen Protectors</span>
                <span className="text-[var(--text-3)] font-medium">25%</span>
              </div>
              <div className="w-full bg-[var(--pill-bg)] rounded-full h-2.5 overflow-hidden">
                <div className="bg-[#F26522] h-full rounded-full opacity-60" style={{ width: '25%' }}></div>
              </div>
            </div>
          </div>
            
          <div className="pt-5 mt-5 border-t border-[var(--border)]">
             <button className="w-full py-3 px-4 rounded-xl bg-[var(--orange-tint)] text-[#F26522] font-bold text-[0.85rem] hover:bg-[#F26522]/15 transition-colors tracking-wide">
                View Full Analytics
             </button>
          </div>
        </div>

      </div>
    </div>
  );
}
