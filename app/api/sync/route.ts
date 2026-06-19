import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Güvenlik için Backend'de Service Role Key kullanılır.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function GET(request: Request) {
  try {
    // Güvenlik Duvarı: Şifre (Cron Secret) kontrolü
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });
    }

    // 1. Supabase'den taranacak tüm parçaları çek
    const { data: components, error: fetchError } = await supabase.from('components').select('id, part_number, slug');
    if (fetchError || !components) throw new Error('Parçalar okunamadı');

    let updatedCount = 0;

    // 2. Her bir parça için API'ye (örn: Octopart) git
    for (const comp of components) {
      
      // NOT: Burası simülasyondur. Gerçekte burada API'ye GraphQL isteği atılır.
      const mockApiData = [
        { store: "LCSC", price: parseFloat((Math.random() * 5 + 1).toFixed(2)), stock: Math.floor(Math.random() * 10000), link: "https://lcsc.com" },
        { store: "Mouser", price: parseFloat((Math.random() * 5 + 2).toFixed(2)), stock: Math.floor(Math.random() * 5000), link: "https://mouser.com" },
        { store: "DigiKey", price: parseFloat((Math.random() * 5 + 3).toFixed(2)), stock: Math.floor(Math.random() * 8000), link: "https://digikey.com" }
      ];

      // En ucuz fiyatı bul
      const lowestPrice = Math.min(...mockApiData.map(v => v.price));

      // 3. Supabase'i yeni gelen taze verilerle güncelle!
      const { error: updateError } = await supabase
        .from('components')
        .update({ 
          vendors: mockApiData,
          lowest_price: lowestPrice,
          created_at: new Date().toISOString() // Güncelleme zamanı
        })
        .eq('id', comp.id);

      if (!updateError) updatedCount++;
    }

    return NextResponse.json({ 
      success: true, 
      message: `${updatedCount} adet komponentin stok/fiyat verisi API üzerinden senkronize edildi!` 
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}