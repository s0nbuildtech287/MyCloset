import { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';
import type { ClothingItem } from '../../../../shared/types';
import WeatherWidget from './WeatherWidget';
import ImageEditor from './ImageEditor';
import ConfirmModal from '../common/ConfirmModal';

import { useClosetStore } from '../../store/closetStore';
import { SUB_CATEGORIES_BY_CATEGORY } from '../../utils/subCategories';
import { useAuthStore } from '../../store/authStore';
import { Heart, Search, Edit3, Trash2, Tag, Calendar, ShoppingBag, Scissors, AlertTriangle } from 'lucide-react';

const MOCK_FALLBACK_ITEMS: ClothingItem[] = [
  {
    id: "1",
    userId: "mock-user-id",
    name: "Áo thun trắng Basic",
    category: "top",
    color: "Trắng",
    brand: "Uniqlo",
    season: "all",
    originalImageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&q=80",
    processingStatus: "done",
    isFavorite: true,
    condition: "new",
    notes: "Áo thun mặc hàng ngày thoải mái.",
    tags: ["basic", "trắng", "t-shirt"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    userId: "mock-user-id",
    name: "Áo Hoodie đen",
    category: "top",
    color: "Đen",
    brand: "Champion",
    season: "winter",
    originalImageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80",
    processingStatus: "done",
    isFavorite: false,
    condition: "new",
    notes: "Áo hoodie ấm áp cho mùa đông.",
    tags: ["hoodie", "đen", "ấm áp"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    userId: "mock-user-id",
    name: "Quần Jeans xanh",
    category: "bottom",
    color: "Xanh dương",
    brand: "Levi's",
    season: "all",
    originalImageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
    processingStatus: "done",
    isFavorite: true,
    condition: "good",
    notes: "Quần jean ống đứng dễ phối đồ.",
    tags: ["jean", "xanh", "levi"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    userId: "mock-user-id",
    name: "Quần Tây đen",
    category: "bottom",
    color: "Đen",
    brand: "Zara",
    season: "all",
    originalImageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80",
    processingStatus: "done",
    isFavorite: false,
    condition: "new",
    notes: "Quần tây đi làm lịch sự.",
    tags: ["trousers", "đen", "công sở"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    userId: "mock-user-id",
    name: "Giày Sneaker trắng",
    category: "shoes",
    color: "Trắng",
    brand: "Adidas",
    season: "all",
    originalImageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80",
    processingStatus: "done",
    isFavorite: true,
    condition: "new",
    notes: "Sneaker trắng năng động.",
    tags: ["sneaker", "trắng", "thể thao"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "6",
    userId: "mock-user-id",
    name: "Giày Chelsea Boots cổ điển",
    category: "shoes",
    color: "Nâu",
    brand: "Timberland",
    season: "winter",
    originalImageUrl: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&q=80",
    processingStatus: "done",
    isFavorite: false,
    condition: "new",
    notes: "Boots da lộn sang trọng.",
    tags: ["boots", "nâu", "da lộn"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "7",
    userId: "mock-user-id",
    name: "Áo khoác Bò Denim",
    category: "outerwear",
    color: "Xanh nhạt",
    brand: "Levi's",
    season: "fall",
    originalImageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&q=80",
    processingStatus: "done",
    isFavorite: false,
    condition: "good",
    notes: "Áo khoác bò phong cách.",
    tags: ["jacket", "denim", "bò"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "8",
    userId: "mock-user-id",
    name: "Áo khoác Da Biker",
    category: "outerwear",
    color: "Đen",
    brand: "AllSaints",
    season: "winter",
    originalImageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
    processingStatus: "done",
    isFavorite: true,
    condition: "new",
    notes: "Áo khoác da biker cá tính.",
    tags: ["jacket", "da", "biker"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "9",
    userId: "mock-user-id",
    name: "Mũ lưỡi trai đen",
    category: "accessory",
    color: "Đen",
    brand: "New Era",
    season: "all",
    originalImageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&q=80",
    processingStatus: "done",
    isFavorite: false,
    condition: "good",
    notes: "Mũ lưỡi trai che nắng.",
    tags: ["cap", "đen", "phụ kiện"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "10",
    userId: "mock-user-id",
    name: "Kính râm Ray-Ban",
    category: "accessory",
    color: "Đen",
    brand: "Ray-Ban",
    season: "summer",
    originalImageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
    processedImageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
    processingStatus: "done",
    isFavorite: false,
    condition: "new",
    notes: "Kính râm đi biển.",
    tags: ["glasses", "kính", "phụ kiện"],
    purchaseUrl: null,
    price: null,
    purchasedAt: null,
    closetId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];


interface WardrobeGridProps {
  onEditItem: (item: ClothingItem) => void;
}

const CATEGORIES = [
  { value: '', label: 'Tất cả' },
  { value: 'top', label: 'Áo' },
  { value: 'bottom', label: 'Quần' },
  { value: 'shoes', label: 'Giày' },
  { value: 'accessory', label: 'Phụ kiện' },
  { value: 'outerwear', label: 'Áo khoác' },
];

const SEASONS = [
  { value: '', label: 'Mọi mùa' },
  { value: 'spring', label: 'Xuân' },
  { value: 'summer', label: 'Hạ' },
  { value: 'fall', label: 'Thu' },
  { value: 'winter', label: 'Đông' },
  { value: 'all', label: 'Cả năm' },
];

export default function WardrobeGrid({ onEditItem }: WardrobeGridProps) {
  const [items, setItems] = useState<ClothingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Stats state
  const [stats, setStats] = useState<{
    totalItems: number;
    favoritesCount: number;
    totalOutfits: number;
    byCategory: Record<string, number>;
  } | null>(null);

  const fetchStats = async () => {
    const isBypass = useAuthStore.getState().accessToken === 'mock-access-token';
    if (isBypass) {
      setStats({
        totalItems: MOCK_FALLBACK_ITEMS.length,
        favoritesCount: MOCK_FALLBACK_ITEMS.filter(i => i.isFavorite).length,
        totalOutfits: 0,
        byCategory: {
          top: MOCK_FALLBACK_ITEMS.filter(i => i.category === 'top').length,
          bottom: MOCK_FALLBACK_ITEMS.filter(i => i.category === 'bottom').length,
          shoes: MOCK_FALLBACK_ITEMS.filter(i => i.category === 'shoes').length,
          accessory: MOCK_FALLBACK_ITEMS.filter(i => i.category === 'accessory').length,
          outerwear: MOCK_FALLBACK_ITEMS.filter(i => i.category === 'outerwear').length,
        }
      });
      return;
    }

    try {
      const res = await apiClient.get('/items/stats');
      setStats(res.data);
    } catch (err) {
      console.error('Failed to fetch statistics', err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // Filter states
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [season, setSeason] = useState('');
  const [isFavorite, setIsFavorite] = useState<boolean | null>(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [conditionFilter, setConditionFilter] = useState('');
  const { activeClosetId } = useClosetStore();
  const [orderBy, setOrderBy] = useState('createdAt_desc');

  const [selectedEditItem, setSelectedEditItem] = useState<ClothingItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);


  // AI duplicate warning modal states
  const [duplicateModalItem, setDuplicateModalItem] = useState<ClothingItem | null>(null);

  const handleShowDuplicateWarning = (item: ClothingItem) => {
    setDuplicateModalItem(item);
  };

  const handleKeepDuplicate = async (id: string) => {
    try {
      await apiClient.patch(`/items/${id}`, {
        duplicateWarning: null
      });
      // Clear warning locally to dismiss warning label
      setItems(items.map(i => i.id === id ? { ...i, duplicateWarning: null } : i));
      setDuplicateModalItem(null);
    } catch (err: any) {
      alert('Không thể giữ lại sản phẩm. Lỗi máy chủ.');
    }
  };

  const handleDeleteDuplicate = async (id: string) => {
    setDuplicateModalItem(null);
    await handleDeleteItem(id);
  };


  // Pagination states
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to page 1 on new search
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // Fetch items
  const fetchItems = async () => {
    if (items.length === 0) {
      setLoading(true);
    }
    setError('');
    const isBypass = useAuthStore.getState().accessToken === 'mock-access-token';
    
    try {
      if (isBypass) {
        throw new Error('Using fallback items in bypass mode');
      }

      const params: any = {
        page,
        limit: pageSize,
      };

      if (category) params.category = category;
      if (subCategory) params.tag = subCategory;
      if (season) params.season = season;
      if (isFavorite !== null) params.isFavorite = isFavorite.toString();
      if (debouncedSearch) params.search = debouncedSearch;
      if (conditionFilter) params.condition = conditionFilter;
      if (activeClosetId) params.closetId = activeClosetId;
      if (orderBy) params.orderBy = orderBy;

      const res = await apiClient.get('/items', { params });
      setItems(res.data.items);
      setTotalPages(res.data.pagination.totalPages);
      fetchStats();
    } catch (err: any) {
      if (isBypass) {
        let filtered = [...MOCK_FALLBACK_ITEMS];
        if (category) {
          filtered = filtered.filter(item => item.category === category);
        }
        if (season) {
          filtered = filtered.filter(item => item.season === season || item.season === 'all');
        }
        if (isFavorite !== null) {
          filtered = filtered.filter(item => item.isFavorite === isFavorite);
        }
        if (debouncedSearch) {
          const s = debouncedSearch.toLowerCase();
          filtered = filtered.filter(item => 
            item.name.toLowerCase().includes(s) || 
            (item.brand && item.brand.toLowerCase().includes(s)) ||
            item.tags.some(t => t.toLowerCase().includes(s))
          );
        }
        setItems(filtered);
        setTotalPages(1);
        fetchStats();
      } else {
        const errMsg = typeof err.response?.data?.error === 'string'
          ? err.response.data.error
          : (err.response?.data?.error?.message || 'Không thể tải danh sách tủ đồ');
        setError(errMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [category, subCategory, season, isFavorite, debouncedSearch, conditionFilter, activeClosetId, orderBy, page, pageSize]);

  // Smart polling for items in processing or pending status
  useEffect(() => {
    const hasProcessing = items.some(
      (item) => item.processingStatus === 'pending' || item.processingStatus === 'processing'
    );

    if (hasProcessing) {
      const interval = setInterval(() => {
        fetchItems();
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [items]);

  // Toggle favorite
  const handleToggleFavorite = async (item: ClothingItem) => {
    try {
      const res = await apiClient.patch(`/items/${item.id}`, {
        isFavorite: !item.isFavorite,
      });
      // Update local state
      setItems(items.map((i) => (i.id === item.id ? res.data : i)));
      fetchStats();
    } catch (err: any) {
      alert('Không thể cập nhật trạng thái yêu thích');
    }
  };

  // Delete item
  const handleDeleteItem = async (id: string) => {
    try {
      await apiClient.delete(`/items/${id}`);
      setItems(items.filter((i) => i.id !== id));
      fetchStats();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Xóa món đồ thất bại');
    }
  };


  return (
    <div className="space-y-6">
      {/* Dashboard Statistics */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#23201D] p-3 sm:p-4 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm flex items-center gap-3 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#C4704F]/10 flex items-center justify-center text-[#C4704F]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider">Tổng sản phẩm</p>
              <h3 className="text-lg sm:text-xl font-bold text-[#2A2521] dark:text-stone-100 mt-0.5">{stats.totalItems}</h3>
            </div>
          </div>

          <div className="bg-white dark:bg-[#23201D] p-3 sm:p-4 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm flex items-center gap-3 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/20 flex items-center justify-center text-red-500 dark:text-red-400">
              <Heart className="h-5 w-5 fill-red-500 stroke-red-500" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider">Yêu thích</p>
              <h3 className="text-lg sm:text-xl font-bold text-[#2A2521] dark:text-stone-100 mt-0.5">{stats.favoritesCount}</h3>
            </div>
          </div>

          <div className="bg-white dark:bg-[#23201D] p-3 sm:p-4 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm flex items-center gap-3 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 flex items-center justify-center text-indigo-500 dark:text-indigo-400">
              <Tag className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider">Bộ phối đồ</p>
              <h3 className="text-lg sm:text-xl font-bold text-[#2A2521] dark:text-stone-100 mt-0.5">{stats.totalOutfits}</h3>
            </div>
          </div>

          <div className="bg-white dark:bg-[#23201D] p-3 sm:p-4 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm flex flex-col justify-center gap-1 col-span-2 lg:col-span-1 transition-colors">
            <p className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider">Tỉ lệ phân loại</p>
            <div className="flex gap-1.5 items-center mt-1">
              <div className="flex-1 h-2 rounded bg-stone-100 dark:bg-stone-800 overflow-hidden flex">
                {Object.entries(stats.byCategory).map(([cat, count]) => {
                  if (count === 0 || stats.totalItems === 0) return null;
                  const pct = (count / stats.totalItems) * 100;
                  const bg = 
                    cat === 'top' ? 'bg-[#C4704F]' :
                    cat === 'bottom' ? 'bg-amber-500' :
                    cat === 'shoes' ? 'bg-emerald-500' :
                    cat === 'outerwear' ? 'bg-blue-500' : 'bg-stone-400';
                  return (
                    <div 
                      key={cat} 
                      className={`${bg} h-full`} 
                      style={{ width: `${pct}%` }} 
                      title={`${cat}: ${count} món (${Math.round(pct)}%)`} 
                    />
                  );
                })}
              </div>
              <span className="text-[10px] font-bold text-stone-500 shrink-0">
                {Object.values(stats.byCategory).filter(c => c > 0).length} loại
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Weather Recommendations Widget */}
      <WeatherWidget />

      {/* Filters Toolbar */}
      <div className="bg-white dark:bg-[#23201D] p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm space-y-4 transition-colors">
        {/* Search and Favorite toggle */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-stone-400 dark:text-stone-500" />
            </span>
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, thương hiệu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 w-full text-sm border border-stone-200 dark:border-stone-750 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#C4704F] focus:border-[#C4704F] bg-[#FAF6F1]/30 dark:bg-stone-900 text-stone-950 dark:text-stone-100"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={orderBy}
              onChange={(e) => {
                setOrderBy(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 text-xs font-semibold border border-stone-200 dark:border-stone-700 rounded-xl text-stone-600 dark:text-stone-400 focus:outline-none bg-white dark:bg-stone-900 focus:ring-1 focus:ring-[#C4704F] focus:border-[#C4704F]"
            >
              <option value="createdAt_desc">Mới nhất</option>
              <option value="createdAt_asc">Cũ nhất</option>
              <option value="price_asc">Giá: Thấp đến Cao</option>
              <option value="price_desc">Giá: Cao đến Thấp</option>
            </select>

            <button
              onClick={() => {
                setIsFavorite(isFavorite === true ? null : true);
                setPage(1);
              }}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium border rounded-xl transition-all ${
                isFavorite === true
                  ? 'border-[#C4704F] bg-[#C4704F]/5 text-[#C4704F]'
                  : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800/40'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isFavorite === true ? 'fill-[#C4704F]' : ''}`} />
              Đồ yêu thích
            </button>
          </div>
        </div>

        {/* Categories, Season, and Condition Filters in responsive grid columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-stone-100 dark:border-stone-800">
          
          {/* Column 1: Categories Pills */}
          <div className="space-y-2 text-left">
            <label className="text-[11px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider block">Danh mục</label>
            <div className="flex gap-1.5 overflow-x-auto pb-1 flex-nowrap md:flex-wrap scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => {
                    setCategory(cat.value);
                    setSubCategory('');
                    setPage(1);
                  }}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    category === cat.value
                      ? 'bg-[#2A2521] dark:bg-stone-100 text-white dark:text-stone-900 shadow-xs'
                      : 'bg-stone-50 dark:bg-stone-900/60 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Season filter */}
          <div className="space-y-2 text-left">
            <label className="text-[11px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider block">Mùa phù hợp</label>
            <div className="flex gap-1.5 overflow-x-auto pb-1 flex-nowrap md:flex-wrap scrollbar-hide">
              {SEASONS.map((se) => (
                <button
                  key={se.value}
                  onClick={() => {
                    setSeason(se.value);
                    setPage(1);
                  }}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    season === se.value
                      ? 'bg-[#8A9A5B] text-white shadow-xs'
                      : 'bg-stone-50 dark:bg-stone-900/60 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {se.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Condition filter */}
          <div className="space-y-2 text-left col-span-1 md:col-span-2 lg:col-span-1">
            <label className="text-[11px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider block">Tình trạng</label>
            <div className="flex gap-1.5 overflow-x-auto pb-1 flex-nowrap md:flex-wrap scrollbar-hide">
              {[
                { value: '', label: 'Tất cả' },
                { value: 'new', label: '✨ Mới' },
                { value: 'good', label: '👍 Tốt' },
                { value: 'old', label: '🍂 Cũ' },
                { value: 'damaged', label: '⚠️ Hỏng/Rách' }
              ].map((cond) => (
                <button
                  key={cond.value}
                  onClick={() => {
                    setConditionFilter(cond.value);
                    setPage(1);
                  }}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    conditionFilter === cond.value
                      ? 'bg-[#C4704F] text-white shadow-xs'
                      : 'bg-stone-50 dark:bg-stone-900/60 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {cond.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Sub-category filter pills when a category is selected */}
        {category && SUB_CATEGORIES_BY_CATEGORY[category] && (
          <div className="pt-3 border-t border-stone-100 dark:border-stone-800 space-y-2 text-left animate-in fade-in duration-200">
            <label className="text-[11px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider block">
              Kiểu đồ chi tiết
            </label>
            <div className="flex gap-1.5 overflow-x-auto pb-1 flex-nowrap md:flex-wrap scrollbar-hide">
              <button
                onClick={() => {
                  setSubCategory('');
                  setPage(1);
                }}
                className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  subCategory === ''
                    ? 'bg-[#C4704F] text-white shadow-xs'
                    : 'bg-stone-50 dark:bg-stone-900/60 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                Tất cả
              </button>
              {SUB_CATEGORIES_BY_CATEGORY[category].map((sub) => (
                <button
                  key={sub}
                  onClick={() => {
                    setSubCategory(subCategory === sub ? '' : sub);
                    setPage(1);
                  }}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    subCategory === sub
                      ? 'bg-[#C4704F] text-white shadow-xs'
                      : 'bg-stone-50 dark:bg-stone-900/60 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200/70 dark:border-stone-700/70'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 text-red-700 dark:text-red-400 p-4 rounded-xl text-center text-sm">
          {error}
        </div>
      )}

      {/* Wardrobe Grid */}
      {loading && items.length === 0 ? (
        /* Shimmer Loading state */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <div key={i} className="bg-white dark:bg-[#23201D] rounded-2xl overflow-hidden border border-stone-100 dark:border-stone-800 shadow-sm animate-pulse space-y-4 pb-4">
              <div className="aspect-square bg-stone-100 dark:bg-stone-800 w-full" />
              <div className="px-4 space-y-2">
                <div className="h-4 bg-stone-100 dark:bg-stone-800 rounded w-3/4" />
                <div className="h-3 bg-stone-100 dark:bg-stone-800 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        /* Empty State */
        <div className="bg-white dark:bg-[#23201D] py-16 px-4 text-center rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm max-w-md mx-auto space-y-4 transition-colors">
          <div className="w-16 h-16 bg-[#FAF6F1] dark:bg-stone-900 rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="h-8 w-8 text-stone-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-[#2A2521] dark:text-stone-200">Tủ đồ đang trống</h3>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Hãy bấm thêm sản phẩm đầu tiên vào tủ đồ cá nhân của bạn nhé!
            </p>
          </div>
        </div>
      ) : (
        /* Grid Display */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="group bg-white dark:bg-[#23201D] rounded-2xl overflow-hidden border border-stone-100 dark:border-stone-800 hover:border-stone-200 dark:hover:border-stone-700 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image card header */}
              <div 
                className="relative aspect-square w-full overflow-hidden flex items-center justify-center border-b border-stone-50 dark:border-stone-800"
                style={{
                  backgroundColor: item.color && item.color.startsWith('#') && item.color.length === 7
                    ? `${item.color}0d`
                    : '#FAF6F180'
                }}
              >
                <img
                  src={item.processingStatus === 'done' && item.processedImageUrl ? item.processedImageUrl : item.originalImageUrl}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className={`object-contain w-full h-full p-2 group-hover:scale-105 transition-transform duration-300 ${
                    item.processingStatus === 'pending' || item.processingStatus === 'processing' ? 'blur-sm grayscale' : ''
                  }`}
                />

                {/* Processing Overlay */}
                {(item.processingStatus === 'pending' || item.processingStatus === 'processing') && (
                  <div className="absolute inset-0 bg-stone-900/30 flex flex-col items-center justify-center text-white p-2">
                    <span className="w-5 h-5 rounded-full border-2 border-t-transparent border-white animate-spin mb-1"></span>
                    <span className="text-[10px] font-bold tracking-wider uppercase drop-shadow-sm">Đang xử lý...</span>
                  </div>
                )}


                {/* Failed Badge */}
                {item.processingStatus === 'failed' && (
                  <span className="absolute top-3 right-3 bg-red-100/90 text-red-700 px-2 py-0.5 rounded text-[9px] font-bold border border-red-200 shadow-sm">
                    Lỗi tách nền
                  </span>
                )}

                {/* Floating tags */}
                {item.isFavorite && (
                  <span className="absolute top-3 left-3 bg-white/95 dark:bg-stone-900/95 text-[#C4704F] p-1.5 rounded-full shadow-sm">
                    <Heart className="h-3.5 w-3.5 fill-[#C4704F] stroke-[#C4704F]" />
                  </span>
                )}

                {/* Damaged Warning Badge */}
                {item.condition === 'damaged' && (
                  <span className="absolute top-3 right-3 bg-rose-500 text-white px-2 py-0.5 rounded-lg text-[9px] font-bold border border-rose-600 shadow-sm z-20 animate-pulse">
                    ⚠️ Hỏng/Rách
                  </span>
                )}

                {/* Duplicate Warning Badge */}
                {item.duplicateWarning && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShowDuplicateWarning(item);
                    }}
                    className="absolute bottom-3 left-3 bg-amber-500 hover:bg-amber-600 text-white px-2 py-0.5 rounded-lg text-[9px] font-bold border border-amber-600 shadow-sm z-20 flex items-center gap-1 transition-all animate-pulse"
                    title="Phát hiện trùng lặp hình ảnh bằng AI"
                  >
                    <span>⚠️ Trùng lặp?</span>
                  </button>
                )}


                {/* Action buttons (Visible on hover, only when not processing) */}
                {item.processingStatus !== 'pending' && item.processingStatus !== 'processing' ? (
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleToggleFavorite(item)}
                      className="p-2 bg-white dark:bg-stone-900 rounded-full shadow hover:bg-stone-50 dark:hover:bg-stone-800 text-[#C4704F] transition-colors"
                      title={item.isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}
                    >
                      <Heart className={`h-4 w-4 ${item.isFavorite ? 'fill-[#C4704F]' : ''}`} />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedEditItem(item);
                        setIsEditorOpen(true);
                      }}
                      className="p-2 bg-white dark:bg-stone-900 rounded-full shadow hover:bg-stone-50 dark:hover:bg-stone-800 text-[#C4704F] transition-colors"
                      title="Tẩy nền thủ công"
                    >
                      <Scissors className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onEditItem(item)}
                      className="p-2 bg-white dark:bg-stone-900 rounded-full shadow hover:bg-stone-50 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 transition-colors"
                      title="Chỉnh sửa"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setConfirmDeleteId(item.id)}
                      className="p-2 bg-white dark:bg-stone-900 rounded-full shadow hover:bg-stone-50 dark:hover:bg-stone-800 text-red-600 transition-colors"
                      title="Xóa món đồ"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  /* Only allow deletion during processing */
                  <div className="absolute inset-0 bg-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <button
                      onClick={() => setConfirmDeleteId(item.id)}
                      className="p-2 bg-white dark:bg-stone-900 rounded-full shadow hover:bg-stone-50 dark:hover:bg-stone-800 text-red-600 transition-colors"
                      title="Xóa món đồ"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Detail body */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400 dark:text-stone-500">
                    {CATEGORIES.find((c) => c.value === item.category)?.label || item.category}
                  </span>
                  <h4 className="font-semibold text-sm text-[#2A2521] dark:text-stone-200 line-clamp-1 group-hover:text-[#C4704F] transition-colors">
                    {item.name}
                  </h4>
                  {item.brand && (
                    <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">{item.brand}</p>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-stone-50 dark:border-stone-800">
                  {/* Meta items */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-500 dark:text-stone-400">
                    {item.season && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {SEASONS.find((s) => s.value === item.season)?.label || item.season}
                      </span>
                    )}
                    {item.price && (
                      <span className="font-semibold text-[#8A9A5B] dark:text-[#E28A64]">
                        {Number(item.price).toLocaleString('vi-VN')} đ
                      </span>
                    )}
                    {item.condition && (
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                        item.condition === 'new' ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400' :
                        item.condition === 'good' ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400' :
                        item.condition === 'old' ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400' :
                        'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400'
                      }`}>
                        {item.condition === 'new' ? 'Mới' :
                         item.condition === 'good' ? 'Tốt' :
                         item.condition === 'old' ? 'Cũ' :
                         'Hỏng'}
                      </span>
                    )}
                  </div>

                  {/* Tags */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="flex items-center gap-0.5 px-2 py-0.5 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 rounded text-[10px]"
                        >
                          <Tag className="h-2 w-2 text-stone-400 dark:text-stone-500" />
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 3 && (
                        <span className="px-1.5 py-0.5 bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 rounded text-[9px]">
                          +{item.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination & page-size control */}
      {items.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6">
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
            <span>Hiển thị:</span>
            {[10, 20, 30, 50].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => {
                  setPageSize(size);
                  setPage(1);
                }}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                  pageSize === size
                    ? 'bg-[#C4704F] text-white shadow-xs'
                    : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800'
                }`}
              >
                {size}
              </button>
            ))}
            <span>món/trang</span>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-3">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1.5 text-xs font-semibold border border-stone-200 dark:border-stone-700 rounded-lg text-stone-600 dark:text-stone-400 bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-50 disabled:pointer-events-none transition-colors"
              >
                Trước
              </button>
              <span className="text-xs text-stone-500 dark:text-stone-400">
                Trang {page} / {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="px-3 py-1.5 text-xs font-semibold border border-stone-200 dark:border-stone-700 rounded-lg text-stone-600 dark:text-stone-400 bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-800 disabled:opacity-50 disabled:pointer-events-none transition-colors"
              >
                Sau
              </button>
            </div>
          )}
        </div>
      )}

      {isEditorOpen && selectedEditItem && (
        <ImageEditor
          itemId={selectedEditItem.id}
          imageUrl={selectedEditItem.processedImageUrl || selectedEditItem.originalImageUrl}
          onClose={() => {
            setIsEditorOpen(false);
            setSelectedEditItem(null);
          }}
          onSave={async () => {
            setIsEditorOpen(false);
            setSelectedEditItem(null);
            await fetchItems();
            fetchStats();
          }}
        />
      )}

      {/* Modal: AI Duplicate Warning Details */}
      {duplicateModalItem && (() => {
        let warning = { matchedItemName: 'Sản phẩm tương tự', similarity: 0.95 };
        try {
          if (duplicateModalItem.duplicateWarning) {
            warning = JSON.parse(duplicateModalItem.duplicateWarning);
          }
        } catch (e) {
          console.error(e);
        }
        return (
          <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-[#23201D] rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4 border border-stone-100 dark:border-stone-800 text-left relative animate-in zoom-in-95 duration-200 transition-colors">
              <div className="flex items-center gap-2.5 text-amber-500 border-b border-stone-100 dark:border-stone-850 pb-3">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <h3 className="text-base font-bold text-[#2A2521] dark:text-stone-100 font-serif">Phát hiện trùng lặp bằng AI</h3>
              </div>
              
              <div className="space-y-3.5 pt-2 text-xs text-stone-600 dark:text-stone-300">
                <p>
                  Hệ thống AI nhận diện hình ảnh của sản phẩm <strong className="text-stone-800 dark:text-stone-200">"{duplicateModalItem.name}"</strong> giống <strong className="text-amber-600 dark:text-amber-400 font-bold">{Math.round(warning.similarity * 100)}%</strong> so với sản phẩm <strong className="text-stone-800 dark:text-stone-200">"{warning.matchedItemName}"</strong> đã có sẵn trong tủ đồ của bạn.
                </p>
                <div className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100/60 dark:border-amber-900/50 p-3 rounded-2xl space-y-1 text-left">
                  <p className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Thông số trùng khớp</p>
                  <p className="font-semibold text-stone-700 dark:text-stone-200">Tên vật phẩm khớp: {warning.matchedItemName}</p>
                  <p className="font-semibold text-stone-700 dark:text-stone-200">Độ tương thích thị giác: {(warning.similarity * 100).toFixed(0)}%</p>
                </div>
                <p className="text-stone-400 dark:text-stone-500 text-[11px] leading-relaxed">
                  * Trùng lặp thường xảy ra khi bạn tải lên cùng một hình ảnh nhiều lần. Bạn có muốn giữ lại sản phẩm này hay xóa bỏ để giải phóng bộ nhớ?
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-stone-100 dark:border-stone-850">
                <button
                  type="button"
                  onClick={() => handleKeepDuplicate(duplicateModalItem.id)}
                  className="px-4 py-2 border border-stone-200 dark:border-stone-700 rounded-xl text-xs font-bold text-stone-500 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                >
                  Giữ lại món này
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteDuplicate(duplicateModalItem.id)}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa sản phẩm trùng
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      <ConfirmModal
        isOpen={confirmDeleteId !== null}
        title="Xóa món đồ khỏi tủ quần áo"
        message="Bạn có chắc chắn muốn xóa món đồ này khỏi tủ quần áo? Hành động này không thể hoàn tác và món đồ sẽ bị loại bỏ vĩnh viễn khỏi hệ thống."
        confirmLabel="Xóa sản phẩm"
        onConfirm={() => {
          if (confirmDeleteId) {
            handleDeleteItem(confirmDeleteId);
            setConfirmDeleteId(null);
          }
        }}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </div>
  );
}

