// Produtos fictícios para demonstração. Substitua affiliateUrl pelos seus links afiliados.
const categories = [
  { name: "Eletrônicos", icon: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=160&q=80" },
  { name: "Celulares e Acessórios", icon: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=160&q=80" },
  { name: "Informática", icon: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=160&q=80" },
  { name: "Casa e Decoração", icon: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=160&q=80" },
  { name: "Cozinha e Utensílios", icon: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=160&q=80" },
  { name: "Eletrodomésticos", icon: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=160&q=80" },
  { name: "Moda Feminina", icon: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=160&q=80" },
  { name: "Moda Masculina", icon: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=160&q=80" },
  { name: "Beleza e Cuidados Pessoais", icon: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=160&q=80" },
  { name: "Saúde e Bem-estar", icon: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=160&q=80" },
  { name: "Esportes e Fitness", icon: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=160&q=80" },
  { name: "Ferramentas e Construção", icon: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=160&q=80" },
  { name: "Automotivo", icon: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=160&q=80" },
  { name: "Brinquedos e Jogos", icon: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=160&q=80" },
  { name: "Bebês e Crianças", icon: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=160&q=80" },
  { name: "Pet Shop", icon: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=160&q=80" },
  { name: "Papelaria e Escritório", icon: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=160&q=80" },
  { name: "Jardim e Lazer", icon: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=160&q=80" },
  { name: "Acessórios e Utilidades", icon: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=160&q=80" },
  { name: "Ofertas e Promoções", icon: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=160&q=80" }
];

// LINKS DE AFILIADO: edite a propriedade "affiliateUrl" de cada produto abaixo.
// Cada produto deve manter seu próprio link; os links ficam ativos em todas as vitrines,
// resultados de pesquisa e páginas de categoria.
const products = [
  { id:1, name:"Fone Bluetooth 5.3 Original Cancelamento de Ruído + Bateria 30h À Prova D’Água", category:"Celulares e Acessórios", price:108.90, originalPrice:189.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-81z1k-mea5ozicdp1d2c@resize_w900_nl.webp", affiliateUrl:"https://s.shopee.com.br/2BHVvVTWqm", sections:["featured","offers","bestsellers","achadinhos"] },
  { id:2, name:" Smartphone 12GB+512GB ram,Câmera 108MP", category:"Celulares e Acessórios", price:1379.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-820lv-mncpm69xsyrm00.webp", affiliateUrl:"https://s.shopee.com.br/5VXxvEpZhl", sections:["featured","achadinhos"] },
  { id:3, name:"Monitor Gamer LED IPS 27", category:"Informática", price:629.90, originalPrice:819.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-820lv-mu3idriia4n7ea.webp", affiliateUrl:"https://s.shopee.com.br/6fjvIZeaXt", sections:["featured","bestsellers","new"] },
  { id:4, name:"Carregador Portátil Mini Power Bank 10000mAh Com 02 Saídas Tipo-C / Lightning", category:"Celulares e Acessórios", price:30.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-81z1k-mf41ipxjrwg70d.webp", affiliateUrl:"https://s.shopee.com.br/4qIH8Ttjd9", sections:["featured","new","achadinhos"] },
  { id:5, name:"Bola de Futsal Topper Ultra Salão Colagem Dupla Oficial", category:"Esportes e Fitness", price:74.90, originalPrice:99.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-820mc-mwsxs53gt2wyc5.webp", affiliateUrl:"https://s.shopee.com.br/4LMOXpbZVk", sections:["offers","bestsellers","achadinhos"] },
  { id:6, name:"Cafeteira elétrica Oster compacta inox 600w", category:"Eletrodomésticos", price:159.90, originalPrice:199.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/sg-11134201-22120-sifoangjorkv23@resize_w900_nl.webp", affiliateUrl:"https://s.shopee.com.br/1gLFNPzw14", sections:["featured","offers","bestsellers"] },
  { id:7, name:"Bolsa feminina de mão luxo com alça...", category:"Moda Feminina", price:94.90, originalPrice:159.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-7r98o-lz8244xpkxlx43.webp", affiliateUrl:"https://s.shopee.com.br/5VXxwssVSG", sections:["featured","offers","new"] },
  { id:8, name:"Relógio inteligente smartwatch masculino", category:"Moda Masculina", price:99.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-7r98o-lqjiibci162r12.webp", affiliateUrl:"https://s.shopee.com.br/5frO9W5itT", sections:["bestsellers","new","achadinhos"] },
  { id:9, name:"Kit Pele de Porcelana para Peles Sensíveis e Gota de Colágeno Kokeshi ", category:"Beleza e Cuidados Pessoais", price:54.90, originalPrice:79.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-820lg-mu3t92b24oozc8@resize_w900_nl.webp", affiliateUrl:"https://s.shopee.com.br/9pgx7U3luE", sections:["offers","new","achadinhos"] },
  { id:10, name:"Câmera De Ação De Bolso 4K WiFi Vlog Recorder Com Tela Giratória", category:"Eletrônicos", price:114.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/cn-11134207-820l4-mrznqnljlzwla3.webp", affiliateUrl:"https://s.shopee.com.br/2qXCnQoAE9", sections:["featured","bestsellers","achadinhos"] },
  { id:11, name:"Queijeira Com Tampa Mesa Posta 18cm Em Acrílico Transparente", category:"Cozinha e Utensílios", price:36.90, originalPrice:59.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_621620-MLA112596376073_062026-F.webp", affiliateUrl:"https://meli.la/1M9dRj6", sections:["offers","bestsellers","new"] },
  { id:12, name:"Chaleira Elétrica 1,8l 1000w Inox Aquecimento ", category:"Cozinha e Utensílios", price:35.90, originalPrice:67.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_Q_NP_744557-MLA120623971839_112026-F.webp", affiliateUrl:"https://meli.la/2bFW5ym", sections:["featured","offers","bestsellers"] },
  { id:13, name:"Kit 6 Taças Diamond 375ml + 1 Jarra Diamante 1,2l Vidro Água", category:"Cozinha e Utensílios", price:77.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_Q_NP_763543-MLB117875336443_092026-B-kit-6-tacas-diamond-375ml-1-jarra-diamante-12l-vidro-agua.webp", affiliateUrl:"https://meli.la/2HmsWxz", sections:["featured","achadinhos","new"] },
  { id:14, name:"Kit 6 Caixas Organizadoras Cesto Tampa Multiuso 2l 6l 16l", category:"Acessórios e Utilidades", price:69.90, originalPrice:84.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_867368-MLB116775273157_082026-F-kit-6-caixas-organizadoras-cesto-tampa-multiuso-2l-6l-16l.webp", affiliateUrl:"https://meli.la/1Neja1S", sections:["offers","new","achadinhos"] },
  { id:15, name:"KIT Carregador Cabo E Fonte Tipo C Lightning ", category:"Celulares e Acessórios", price:59.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820li-mvbxuesz3s3k30.webp", affiliateUrl:"https://s.shopee.com.br/9V46mcyuou", sections:["featured","bestsellers","new"] },
  { id:16, name:"Caixa Caixinha De Som Bluetooth Potente", category:"Ofertas e Promoções", price:62.90, originalPrice:99.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820m9-mm9qmldg6rcw4b.webp", affiliateUrl:"https://s.shopee.com.br/9V46mqy0H2", sections:["offers","bestsellers","achadinhos"] },
  { id:17, name:"Creatina Monohidratada Pura 300g", category:"Saúde e Bem-estar", price:39.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820l8-ms0du9lcw8p1d3.webp", affiliateUrl:"https://s.shopee.com.br/5VXy1tPXEP", sections:["featured","new","achadinhos"] },
  { id:18, name:"Air Fryer Fritadeira Elétrica Digital Extream 4,3L", category:"Cozinha e Utensílios", price:332.90, originalPrice:389.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mid7bqa04jk1a0.webp", affiliateUrl:"https://s.shopee.com.br/8AYjD29Sfk", sections:["offers","bestsellers","new"] },
  { id:19, name:"Tênis de Corrida Ultraleves Profissionais", category:"Esportes e Fitness", price:82.90, originalPrice:119.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-8259r-mrw7mkckgu0xad.webp", affiliateUrl:"https://s.shopee.com.br/4qIHF5HZQp", sections:["featured","offers","achadinhos"] },
  { id:20, name:"Bola Futebol de Campo Dualt", category:"Esportes e Fitness", price:59.90, originalPrice:89.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-8259s-mqm8sh90mrd921.webp", affiliateUrl:"https://s.shopee.com.br/30qd3vJR5E", sections:["offers","bestsellers","new","achadinhos"] },
  { id:21, name:"Samsung Galaxy S22 Ultra 5G 8 Ram G256GB", category:"Celulares e Acessórios", price:1198.99, originalPrice:1799.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mhi6kvtlvbb657.webp", affiliateUrl:"https://s.shopee.com.br/70Mlpcqmgt", sections:["featured"] },
  { id:22, name:"Copo Térmico Grande 1200ML Com Alça", category:"Cozinha e Utensílios", price:49.90, originalPrice:69.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m9fx32anh92x9e.webp", affiliateUrl:"https://s.shopee.com.br/LprtZbN35", sections:["featured","offers"] },
  { id:23, name:"Máquina De Café Automática Cafeteira Espresso ", category:"Eletrodomésticos", price:389.90, originalPrice:449.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mcrsqihfnz1u7f.webp", affiliateUrl:"https://s.shopee.com.br/3g6JrzmcXb", sections:["featured","bestsellers"] },
  { id:24, name:"Computador Gamer I5 8gb Ssd 240gb + Wifi + GT 210 Nvidia", category:"Informática", price:1499.90, originalPrice:1999.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m3y0v994pvso75.webp", affiliateUrl:"https://s.shopee.com.br/3qPk4VgK2L", sections:["featured","new"] },
  { id:25, name:"Kit 20 Potes Herméticos 2,3litros 1,1litro 480ml", category:"Cozinha e Utensílios", price:233.90, originalPrice:259.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ld-mp8722qtssg1d3.webp", affiliateUrl:"https://s.shopee.com.br/2LawHw405S", sections:["bestsellers","achadinhos"] },
  { id:26, name:"Suporte Para Notebook Base Ajustável Led Refrigerada", category:"Informática", price:49.90, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-7r98o-m5w2jw5i82h107.webp", affiliateUrl:"https://s.shopee.com.br/20y5tVR9hm", sections:["featured","new"] },
  { id:27, name:"Lavadora De Alta Pressão Vonder C/ Rodas", category:"Eletrodomésticos", price:379.90, originalPrice:499.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-7r98o-m86573g91ngx80.webp", affiliateUrl:"https://s.shopee.com.br/W9I6zI4lJ", sections:["bestsellers","achadinhos"] },
  { id:28, name:"PARAFUSADEIRA E FURADEIRA A BATERIA PF21B2 21V", category:"Ferramentas e Construção", price:99.90, originalPrice:189.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/sg-11134201-824ij-mefom612h69td4.webp", affiliateUrl:"https://s.shopee.com.br/6VQVGGORRb", sections:["featured","bestsellers"] },
  { id:29, name:"Inova caixa de som bluetooth tws Luz RGB", category:"Eletrônicos", price:199.90, originalPrice:279.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-7r98o-md18ytp2loaa9c.webp", affiliateUrl:"https://s.shopee.com.br/2LawIknO0I", sections:["new","achadinhos"] },
  { id:30, name:"Espelho Grande Orgânico de Corpo Inteiro com Led", category:"Beleza e Cuidados Pessoais", price:299.90, originalPrice:339.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-81z1k-mfy2qheuud516e.webp", affiliateUrl:"https://s.shopee.com.br/30qd69Y1AG", sections:["featured","new"] },
  { id:31, name:"Kit 3 Calcinha Fio Dental Renda Pingente Pimenta Microfibra ", category:"Moda Feminina", price:25.90, originalPrice:28.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-81ztc-mj7dp9rig9vlc8.webp", affiliateUrl:"https://s.shopee.com.br/2LawLtsgzZ", sections:["featured","bestsellers"] },
  { id:32, name:"Conjunto Cortador De Legumes", category:"Cozinha e Utensílios", price:45.90, originalPrice:89.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-7r98o-mau0bpvh8nm79c.webp", affiliateUrl:"https://s.shopee.com.br/6q3LiPidHH", sections:["featured","achadinhos"] },
  { id:33, name:"Bicicleta Aro 29 GT Sprint MX7 24V", category:"Esportes e Fitness", price:799.90, originalPrice:979.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-81z1k-me910y70d7nmf6.webp", affiliateUrl:"https://s.shopee.com.br/5VXy895GO9", sections:["featured","new"] },
  { id:34, name:"Kit 5 Perfumes Masculinos 100ml", category:"Beleza e Cuidados Pessoais", price:129.90, originalPrice:299.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-820lb-mppt57q4o3k078.webp", affiliateUrl:"https://s.shopee.com.br/4fyr8mha6d", sections:["featured","bestsellers"] },
  { id:35, name:"Calça Cargo Feminina Wide Leg Cintura Alta", category:"Moda Feminina", price:55.90, originalPrice:79.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_865776-MLB123045680909_122026-F-calca-cargo-feminina-wide-leg-cintura-alta-jeans-stillger.webp", affiliateUrl:"https://meli.la/12KnFwf", sections:["featured","achadinhos"] },
  { id:36, name:"Vestido De Alfaiataria Feminino Curto Elegante", category:"Moda Feminina", price:54.90, originalPrice:79.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_962638-MLB124369650743_122026-F-vestido-de-alfaiataria-feminino-curto-elegante-sem-mangas.webp", affiliateUrl:"https://meli.la/1hRJ2wg", sections:["featured","new"] },
  { id:37, name:"Kit 3 Shorts Alfaiataria Feminino Moda Luxo", category:"Moda Feminina", price:74.90, originalPrice:129.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_753025-MLB108657959810_032026-F-kit-3-shorts-alfaiataria-feminino-moda-luxo-com-cinto-brinde.webp", affiliateUrl:"https://meli.la/1e1w5h4", sections:["bestsellers","achadinhos"] },
  { id:38, name:"Kit 3 T-shirts Oversized Colorful", category:"Moda Feminina", price:129.90, originalPrice:179.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_954911-MLB110950081947_042026-F-kit-3-t-shirts-oversized-colorful-algodao-clea-store.webp", affiliateUrl:"https://meli.la/12KrQLm", sections:["featured","new"] },
  { id:39, name:"Calça Pantalona De Linho Com Cinto Fake", category:"Moda Feminina", price:45.90, originalPrice:69.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-820lo-mmnkmlovsk5j27.webp", affiliateUrl:"https://s.shopee.com.br/7KzcMhXAUc", sections:["featured","bestsellers"] },
  { id:40, name:"Sutiã Push De Espessura Elevador De Peito Adesivo", category:"Moda Feminina", price:22.90, originalPrice:29.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/sg-11134201-825zv-mjfq1wfnkm4ia7.webp", affiliateUrl:"https://s.shopee.com.br/2VuMc1bRrN", sections:["featured","bestsellers"] },
  { id:41, name:"The Perfect Top Insider", category:"Moda Feminina", price:169.90, originalPrice:199.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/sg-11134201-824j3-mfo1d0tts1l4ea.webp", affiliateUrl:"https://s.shopee.com.br/2LawPqlyvQ", sections:["bestsellers","achadinhos"] },
  { id:42, name:"Calça Jeans Feminina Wide Leg", category:"Moda Feminina", price:69.90, originalPrice:89.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-7r98o-m7tz7imdb29uf2.webp", affiliateUrl:"https://s.shopee.com.br/2VuMcMXMhm", sections:["featured","new"] },
  { id:43, name:"BLUSA PLUS SIZE FEMININA SOCIAL DISCRETA MODA MODERNA", category:"Moda Feminina", price:38.90, originalPrice:64.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81ztc-mkeh9v644vepce.webp", affiliateUrl:"https://s.shopee.com.br/1W1pyHa2lZ", sections:["achadinhos","new"] },
  { id:44, name:"Biquíni Feminino Cortininha com Amarração e Tassel Estampado Fio Dental", category:"Moda Feminina", price:34.90, originalPrice:49.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820l9-mvqwmty73jeo67.webp", affiliateUrl:"https://s.shopee.com.br/3qPklByCvW", sections:["bestsellers","achadinhos"] },
  { id:45, name:"Casaco Teddy Estrelado - Casaco Feminino Em Tecido Peluciado", category:"Moda Feminina", price:79.90, originalPrice:109.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mbhba8yofnxe4f.webp", affiliateUrl:"https://s.shopee.com.br/2LawyZVU6N", sections:["featured","bestsellers"] },
  { id:46, name:"Blusa Feminina Borboleta Glorious Minimalista Casual ", category:"Moda Feminina", price:22.90, originalPrice:37.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m8i5nab18eepce.webp", affiliateUrl:"https://s.shopee.com.br/6L75k38y8n", sections:["featured","achadinhos"] },
  { id:47, name:"Tênis Feminino Casual Retrô Conforto", category:"Moda Feminina", price:69.90, originalPrice:129.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_958803-MLB116894819540_092026-F-tenis-feminino-casual-retro-conforto-academia-branco-preto.webp", affiliateUrl:"https://meli.la/127NgPG", sections:["featured","new"] },
  { id:48, name:"Kit 2 Vestidos Rodado Soltinho Bolso Alcinha Leve", category:"Moda Feminina", price:75.90, originalPrice:85.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_694612-MLB110606148188_052026-F-kit-2-vestidos-rodado-soltinho-bolso-alcinha-leve-moda-lindo.webp", affiliateUrl:"https://meli.la/1Up3ncU", sections:["achadinhos","new"] },
  { id:49, name:"Vestido Feminino Midi Elegante Moda Tendência", category:"Moda Feminina", price:95.90, originalPrice:159.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_878055-MLB121929346991_112026-F-vestido-feminino-midi-elegante-moda-tendencia.webp", affiliateUrl:"https://meli.la/1h6WuEe", sections:["featured","bestsellers"] },
  { id:50, name:"Vestido Longo Feminino Midi Regata Suplex", category:"Moda Feminina", price:69.90, originalPrice:189.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_725812-MLB118511406801_092026-F-vestido-longo-feminino-midi-regata-suplex-moda-casual-verao.webp", affiliateUrl:"https://meli.la/2PDmK5y", sections:["featured","achadinhos"] },
  { id:51, name:"Vestido Decote Transpassado Envelope Manga Curta", category:"Moda Feminina", price:74.90, originalPrice:129.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_803191-MLB107825667345_022026-F-vestido-decote-transpassado-envelope-manga-curta-soltinho.webp", affiliateUrl:"https://meli.la/15WkUjQ", sections:["featured","achadinhos"] },
  { id:52, name:"Kit 3 Camisetas Manga Curta Blusas Femininas Baby Look", category:"Moda Feminina", price:46.90, originalPrice:79.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_708747-MLB113776295415_062026-F-kit-3-camisetas-manga-curta-blusas-femininas-baby-look-comfy.webp", affiliateUrl:"https://meli.la/23u8xLB", sections:["featured","achadinhos"] },
  { id:53, name:"Celular Samsung Galaxy A17, 128gb, 4gb Ram - Preto", category:"Eletrônicos", price:920.00, originalPrice:1449.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_868127-MLA118013296557_092026-F.webp", affiliateUrl:"https://meli.la/2sp9CPM", sections:[] },
  { id:54, name:"Celular Samsung Galaxy S26 FE 128GB, 8GB RAM Tela 6,7 - Grafite", category:"Eletrônicos", price:3499.90, originalPrice:5499.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_778540-MLA117213952535_092026-F.webp", affiliateUrl:"https://meli.la/1R5t8tb", sections:[] },
  { id:55, name:"Celular Samsung Galaxy Z Fold8 Ultra 512gb, 12gb Ram; 8.0 - Preto", category:"Eletrônicos", price:14579.90, originalPrice:16199.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_802258-MLA113941637906_072026-F.webp", affiliateUrl:"https://meli.la/1CY7U1E", sections:[] },
  { id:56, name:"Celular Samsung Galaxy A17 Com Ia, 256gb, 8gb Ram, Câm De 50mp", category:"Eletrônicos", price:1319.90, originalPrice:1987.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_889169-MLA96868779849_102025-F.webp", affiliateUrl:"https://meli.la/1nXi6NW", sections:[] },
  { id:57, name:"Smartwatch Samsung Galaxy Watch9 44mm Bluetooth com GPS", category:"Eletrônicos", price:1659.90, originalPrice:2999.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_959337-MLA115721542527_082026-F.webp", affiliateUrl:"https://meli.la/2ws78mU", sections:[] },
  { id:58, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:59, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:60, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:61, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:62, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:63, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:64, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:65, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:66, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:67, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:68, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:69, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:70, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:71, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] },
  { id:72, name:"", category:"Eletrônicos", price:"", originalPrice:null, marketplace:"", image:"", affiliateUrl:"", sections:[] }

];

const state = {
  favorites: JSON.parse(localStorage.getItem("utillitudoFavorites") || "[]"),
  bag: JSON.parse(localStorage.getItem("utillitudoBag") || "[]"),
  category: "",
  query: ""
};
const money = value => value === "" || value === null || value === undefined
  ? ""
  : value.toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
const discount = product => product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

// Validação simples para ajudar na configuração dos links afiliados.
const affiliateUrl = product => {
  if (!product.affiliateUrl || !/^https?:\/\//i.test(product.affiliateUrl)) {
    console.warn(`Produto "${product.name}" (ID ${product.id}) precisa de um affiliateUrl válido.`);
    return "#";
  }
  return product.affiliateUrl;
};

function categoryProductCard(product) {
  const pct = discount(product);
  const isFavorite = state.favorites.includes(product.id);
  return `<article class="product-card"><div class="product-card__image"><img src="${product.image}" alt="${product.name}" loading="lazy">${pct > 0 ? `<span class="discount-badge">-${pct}%</span>` : ""}<button class="favorite-btn ${isFavorite ? "active" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg></button></div><div class="product-card__body"><span class="marketplace">${product.marketplace}</span><h3 class="product-name">${product.name}</h3><div class="price-row">${product.originalPrice ? `<span class="old-price">${money(product.originalPrice)}</span>` : ""}<span class="price">${money(product.price)}</span></div><div class="product-card__actions"><a class="btn" href="${affiliateUrl(product)}" target="_blank" rel="sponsored noopener noreferrer">Ver produto</a><button class="bag-add-btn ${state.bag.includes(product.id) ? "active" : ""}" type="button" data-bag="${product.id}">${state.bag.includes(product.id) ? "Na sacola ✓" : "Adicionar à sacola"}</button></div></div></article>`;
}

function initCategoryPage() {
  const categoryName = document.body.dataset.categoryPage;
  const category = categories.find(item => item.name === categoryName) || categories[0];
  document.title = `${category.name} | UTILLITUDO`;

  document.body.innerHTML = `
    <header class="header">
      <div class="container header__main">
        <a class="logo" href="index.html"><span class="logo__mark">U</span><span>UTILLITUDO</span></a>
        <form class="search" onsubmit="event.preventDefault(); location.href='index.html?search=' + encodeURIComponent(this.querySelector('input').value)">
          <label class="sr-only" for="categorySearch">Pesquisar produtos</label>
          <input id="categorySearch" type="search" placeholder="Buscar produtos...">
          <button type="submit" aria-label="Pesquisar">⌕</button>
        </form>
      </div>
      <nav class="nav"><div class="container nav__inner"><a href="index.html">Início</a><a href="index.html#categorias">Todas as categorias</a><a href="index.html#ofertas">Ofertas</a></div></nav>
    </header>
    <main class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Início</a><span>›</span><strong>${category.name}</strong></nav>
      <section class="category-hero" style="--category-image:url('${category.icon}')">
        <div><span class="section-kicker">CATEGORIA UTILLITUDO</span><h1>${category.name}</h1><p>Produtos selecionados da categoria ${category.name}.</p></div>
      </section>
      <section class="store-section">
        <div class="section-heading"><div><span class="section-kicker">NAVEGUE E DESCUBRA</span><h2>${category.name}</h2></div><span id="categoryCount"></span></div>
        <div class="toolbar" style="margin-bottom:20px"><span id="categoryResultCount"></span><label>Ordenar por <select id="categorySort"><option value="featured">Relevância</option><option value="priceAsc">Menor preço</option><option value="priceDesc">Maior preço</option><option value="discountDesc">Maior desconto</option></select></label></div>
        <div class="product-grid" id="categoryGrid"></div>
      </section>
    </main>
    <footer class="footer"><div class="container footer__bottom"><span>© 2026 UTILLITUDO. Todos os direitos reservados.</span><span>Alguns links podem gerar comissão, sem custo adicional ao comprador.</span></div></footer>
    <button class="back-to-top visible" type="button" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Voltar ao topo">↑</button>
  `;

  function renderCategoryProducts() {
    let list = products.filter(product => product.category === categoryName);
    const sort = document.getElementById("categorySort").value;
    if (sort === "priceAsc") list.sort((a,b) => a.price - b.price);
    if (sort === "priceDesc") list.sort((a,b) => b.price - a.price);
    if (sort === "discountDesc") list.sort((a,b) => discount(b) - discount(a));
    document.getElementById("categoryGrid").innerHTML = list.length ? list.map(categoryProductCard).join("") : '<div class="empty-state"><h3>Em breve novos produtos desta categoria</h3></div>';
    document.getElementById("categoryResultCount").textContent = `${list.length} produto${list.length === 1 ? "" : "s"}`;
  }

  document.getElementById("categorySort").addEventListener("change", renderCategoryProducts);
  renderCategoryProducts();
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-favorite]");
    if (button) {
      const id = Number(button.dataset.favorite);
      const index = state.favorites.indexOf(id);
      if (index >= 0) state.favorites.splice(index,1);
      else state.favorites.push(id);
      localStorage.setItem("utillitudoFavorites", JSON.stringify(state.favorites));
      renderCategoryProducts();
    }
    const bagButton = event.target.closest("[data-bag]");
    if (bagButton) {
      const id = Number(bagButton.dataset.bag);
      const index = state.bag.indexOf(id);
      if (index >= 0) state.bag.splice(index,1);
      else state.bag.push(id);
      localStorage.setItem("utillitudoBag", JSON.stringify(state.bag));
      renderCategoryProducts();
    }
  });
}

if (document.body?.dataset.categoryPage) {
  initCategoryPage();
} else {
  initIndexPage();
}

function initIndexPage() {

function heartIcon() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>';
}

function productCard(product) {
  const pct = discount(product);
  const isFavorite = state.favorites.includes(product.id);
  return `
    <article class="product-card">
      <div class="product-card__image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${pct > 0 ? `<span class="discount-badge">-${pct}%</span>` : ""}
        <button class="favorite-btn ${isFavorite ? "active" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}">${heartIcon()}</button>
      </div>
      <div class="product-card__body">
        <span class="marketplace">${product.marketplace}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="price-row">
          ${product.originalPrice ? `<span class="old-price">${money(product.originalPrice)}</span>` : ""}
          <span class="price">${money(product.price)}</span>
        </div>
        <div class="product-card__actions">
          <a class="btn" href="${affiliateUrl(product)}" target="_blank" rel="sponsored noopener noreferrer">Ver produto</a>
          <button class="bag-add-btn ${state.bag.includes(product.id) ? "active" : ""}" type="button" data-bag="${product.id}">${state.bag.includes(product.id) ? "Na sacola ✓" : "Adicionar à sacola"}</button>
        </div>
      </div>
    </article>`;
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = categories.map(category => `
    <button class="category-card" type="button" data-category="${category.name}">
      <span class="category-card__icon"><img src="${category.icon}" alt="" loading="lazy"></span>
      <span>${category.name}</span>
    </button>`).join("");
  document.getElementById("footerCategories").innerHTML = categories.slice(0,8).map(category =>
    `<li><a href="#categorias" data-footer-category="${category.name}">${category.name}</a></li>`).join("");
}

function renderSection(section, targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = products.filter(product => product.sections.includes(section)).slice(0,5).map(productCard).join("");
}

function applyFiltersAndSort() {
  let list = [...products];
  if (state.category) list = list.filter(product => product.category === state.category);
  if (state.query) {
    const q = state.query.toLocaleLowerCase();
    list = list.filter(product => `${product.name} ${product.category} ${product.marketplace}`.toLocaleLowerCase().includes(q));
  }
  const sort = document.getElementById("sortSelect").value;
  if (sort === "priceAsc") list.sort((a,b) => a.price - b.price);
  if (sort === "priceDesc") list.sort((a,b) => b.price - a.price);
  if (sort === "discountDesc") list.sort((a,b) => discount(b) - discount(a));

  const active = Boolean(state.category || state.query);
  document.getElementById("searchResults").hidden = !active;
  document.querySelectorAll(".store-section").forEach(section => section.hidden = active);
  document.getElementById("resultCount").textContent = active ? `${list.length} produto${list.length === 1 ? "" : "s"} encontrado${list.length === 1 ? "" : "s"}` : "";
  document.getElementById("clearFilter").hidden = !active;
  document.getElementById("emptyState").hidden = list.length > 0;
  document.getElementById("resultsGrid").hidden = list.length === 0;
  document.getElementById("resultsGrid").innerHTML = list.map(productCard).join("");
  document.querySelectorAll(".category-card").forEach(card => card.classList.toggle("active", card.dataset.category === state.category));
  if (state.category) document.getElementById("resultsTitle").textContent = state.category;
  if (state.query) document.getElementById("resultsTitle").textContent = `Resultados para "${state.query}"`;
  updateFavoriteButtons();
}

function clearFilters() {
  state.category = "";
  state.query = "";
  document.getElementById("searchInput").value = "";
  applyFiltersAndSort();
  document.querySelectorAll(".store-section").forEach(section => section.hidden = false);
  document.getElementById("searchResults").hidden = true;
  document.getElementById("resultCount").textContent = "";
}

function toggleFavorite(id) {
  id = Number(id);
  const index = state.favorites.indexOf(id);
  if (index >= 0) state.favorites.splice(index,1);
  else state.favorites.push(id);
  localStorage.setItem("utillitudoFavorites", JSON.stringify(state.favorites));
  updateFavoriteButtons();
  renderFavorites();
  showToast(index >= 0 ? "Produto removido dos favoritos." : "Produto salvo nos favoritos.");
}

function updateFavoriteButtons() {
  document.getElementById("favoriteCount").textContent = state.favorites.length;
  const bagCount = document.getElementById("bagCount");
  if (bagCount) bagCount.textContent = state.bag.length;
  document.querySelectorAll("[data-favorite]").forEach(button => {
    const active = state.favorites.includes(Number(button.dataset.favorite));
    button.classList.toggle("active", active);
    button.setAttribute("aria-label", active ? "Remover dos favoritos" : "Adicionar aos favoritos");
  });
}

function renderFavorites() {
  const content = document.getElementById("favoritesContent");
  if (!content) return;
  const favorites = products.filter(product => state.favorites.includes(product.id));
  if (!favorites.length) {
    content.innerHTML = '<div class="drawer-empty"><h3>Sua lista está vazia</h3><p>Toque no coração dos produtos para salvar aqui.</p></div>';
    return;
  }
  content.innerHTML = favorites.map(product => `
    <div class="favorite-item">
      <img src="${product.image}" alt="">
      <div><strong>${product.name}</strong><span>${money(product.price)}</span></div>
      <button type="button" data-remove-favorite="${product.id}" aria-label="Remover favorito">×</button>
    </div>`).join("");
}

function renderBag() {
  const content = window.document.getElementById("bagContent");
  if (!content) return;
  const bagItems = products.filter(product => state.bag.includes(product.id));
  window.document.getElementById("bagCount").textContent = bagItems.length;
  if (!bagItems.length) {
    content.innerHTML = '<div class="drawer-empty"><h3>Sua sacola está vazia</h3><p>Adicione produtos para montar sua lista de interesses.</p></div>';
    return;
  }
  content.innerHTML = bagItems.map(product => `
    <div class="favorite-item">
      <img src="${product.image}" alt="">
      <div><strong>${product.name}</strong><span>${money(product.price)}</span><a href="${affiliateUrl(product)}" target="_blank" rel="sponsored noopener noreferrer" style="display:block;font-size:11px;margin-top:5px">Ver no marketplace</a></div>
      <button type="button" data-remove-bag="${product.id}" aria-label="Remover da sacola">×</button>
    </div>`).join("");
}

function toggleBag(id) {
  id = Number(id);
  const index = state.bag.indexOf(id);
  if (index >= 0) state.bag.splice(index,1);
  else state.bag.push(id);
  localStorage.setItem("utillitudoBag", JSON.stringify(state.bag));
  renderBag();
  document.querySelectorAll("[data-bag]").forEach(button => {
    const active = state.bag.includes(Number(button.dataset.bag));
    button.classList.toggle("active", active);
    button.textContent = active ? "Na sacola ✓" : "Adicionar à sacola";
  });
  showToast(index >= 0 ? "Produto removido da sacola." : "Produto adicionado à sacola.");
}

function openBagSafe() {
  renderBag();
  window.document.querySelector("#bagDrawer").classList.add("open");
  window.document.querySelector("#drawerBackdrop").classList.add("open");
  window.document.querySelector("#bagDrawer").setAttribute("aria-hidden","false");
}

function openBag() {
  renderBag();
  document.getElementByById("bagDrawer").classList.add("open");
  document.getElementById("drawerBackdrop").classList.add("open");
  document.getElementById("bagDrawer").setAttribute("aria-hidden","false");
}

function closeBagSafe() {
  window.document.querySelector("#bagDrawer").classList.remove("open");
  window.document.querySelector("#drawerBackdrop").classList.remove("open");
  window.document.querySelector("#bagDrawer").setAttribute("aria-hidden","true");
}

function closeBag() {
  document.getElementById("bagDrawer").classList.remove("open");
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.getElementById("bagDrawer").setAttribute("aria-hidden","true");
}

function openAccount() {
  renderAccount();
  document.getElementById("accountModal").classList.add("open");
  document.getElementById("accountModal").setAttribute("aria-hidden","false");
}

function closeAccount() {
  document.getElementById("accountModal").classList.remove("open");
  document.getElementById("accountModal").setAttribute("aria-hidden","true");
}

function getAccountProfile() {
  return JSON.parse(localStorage.getItem("utillitudoAccount") || "null");
}

function renderAccount() {
  const profile = getAccountProfile();
  const form = document.getElementById("accountForm");
  const profileBox = document.getElementById("accountProfile");
  const logout = document.getElementById("logoutAccount");
  form.hidden = Boolean(profile);
  profileBox.hidden = !profile;
  logout.hidden = !profile;
  if (profile) {
    profileBox.innerHTML = `<strong>${profile.name}</strong><br>${profile.email}`;
  }
}

function openFavorites() {
  renderFavorites();
  document.getElementById("favoritesDrawer").classList.add("open");
  document.getElementById("drawerBackdrop").classList.add("open");
  document.getElementById("favoritesDrawer").setAttribute("aria-hidden","false");
}

function closeFavorites() {
  document.getElementById("favoritesDrawer").classList.remove("open");
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.getElementById("favoritesDrawer").setAttribute("aria-hidden","true");
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

// Banner carousel
let heroIndex = 0;
let heroTimer;
const heroSlides = [...document.querySelectorAll(".hero__slide")];
function showHero(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide,i) => slide.classList.toggle("active", i === heroIndex));
  document.querySelectorAll("#heroDots button").forEach((dot,i) => dot.classList.toggle("active", i === heroIndex));
}
function resetHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => showHero(heroIndex + 1), 6000);
}
function initHero() {
  const dots = document.getElementById("heroDots");
  dots.innerHTML = heroSlides.map((_,i) => `<button type="button" class="${i===0?"active":""}" aria-label="Banner ${i+1}" data-slide="${i}"></button>`).join("");
  dots.addEventListener("click", event => {
    if (event.target.dataset.slide) { showHero(Number(event.target.dataset.slide)); resetHeroTimer(); }
  });
  document.getElementById("heroPrev").addEventListener("click", () => { showHero(heroIndex - 1); resetHeroTimer(); });
  document.getElementById("heroNext").addEventListener("click", () => { showHero(heroIndex + 1); resetHeroTimer(); });
  resetHeroTimer();
}

document.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
  const bagButton = event.target.closest("[data-bag]");
  if (bagButton) toggleBag(bagButton.dataset.bag);
  const removeButton = event.target.closest("[data-remove-favorite]");
  if (removeButton) toggleFavorite(removeButton.dataset.removeFavorite);
  const removeBagButton = event.target.closest("[data-remove-bag]");
  if (removeBagButton) toggleBag(removeBagButton.dataset.removeBag);
  const categoryCard = event.target.closest("[data-category]");
  if (categoryCard) {
    const slugs = {
      "Eletrônicos":"eletronicos","Celulares e Acessórios":"celulares-acessorios","Informática":"informatica","Casa e Decoração":"casa-decoracao","Cozinha e Utensílios":"cozinha-utensilios","Eletrodomésticos":"eletrodomesticos","Moda Feminina":"moda-feminina","Moda Masculina":"moda-masculina","Beleza e Cuidados Pessoais":"beleza-cuidados","Saúde e Bem-estar":"saude-bem-estar","Esportes e Fitness":"esportes-fitness","Ferramentas e Construção":"ferramentas-construcao","Automotivo":"automotivo","Brinquedos e Jogos":"brinquedos-jogos","Bebês e Crianças":"bebes-criancas","Pet Shop":"pet-shop","Papelaria e Escritório":"papelaria-escritorio","Jardim e Lazer":"jardim-lazer","Acessórios e Utilidades":"acessorios-utilidades","Ofertas e Promoções":"ofertas-promocoes"
    };
    location.href = `${slugs[categoryCard.dataset.category]}.html`;
  }
  const footerCategory = event.target.closest("[data-footer-category]");
  if (footerCategory) {
    const slugs = {
      "Eletrônicos":"eletronicos","Celulares e Acessórios":"celulares-acessorios","Informática":"informatica","Casa e Decoração":"casa-decoracao","Cozinha e Utensílios":"cozinha-utensilios","Eletrodomésticos":"eletrodomesticos","Moda Feminina":"moda-feminina","Moda Masculina":"moda-masculina","Beleza e Cuidados Pessoais":"beleza-cuidados","Saúde e Bem-estar":"saude-bem-estar","Esportes e Fitness":"esportes-fitness","Ferramentas e Construção":"ferramentas-construcao","Automotivo":"automotivo","Brinquedos e Jogos":"brinquedos-jogos","Bebês e Crianças":"bebes-criancas","Pet Shop":"pet-shop","Papelaria e Escritório":"papelaria-escritorio","Jardim e Lazer":"jardim-lazer","Acessórios e Utilidades":"acessorios-utilidades","Ofertas e Promoções":"ofertas-promocoes"
    };
    location.href = `${slugs[footerCategory.dataset.footerCategory]}.html`;
  }
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  state.query = document.getElementById("searchInput").value.trim();
  state.category = "";
  applyFiltersAndSort();
  if (state.query) document.getElementById("searchResults").scrollIntoView({ behavior:"smooth", block:"start" });
});

document.getElementById("searchInput").addEventListener("input", event => {
  if (!event.target.value) {
    state.query = "";
    if (!state.category) clearFilters();
  }
});
document.getElementById("sortSelect").addEventListener("change", applyFiltersAndSort);
document.getElementById("clearFilter").addEventListener("click", clearFilters);
document.getElementById("favoritesBtn").addEventListener("click", openFavorites);
document.getElementById("bagBtn").addEventListener("click", openBagSafe);
document.getElementById("closeFavorites").addEventListener("click", closeFavorites);
document.getElementById("closeBag").addEventListener("click", closeBagSafe);
document.getElementById("drawerBackdrop").addEventListener("click", () => { closeFavorites(); closeBagSafe(); });
document.getElementById("accountBtn").addEventListener("click", openAccount);
document.getElementById("closeAccount").addEventListener("click", closeAccount);
document.getElementById("accountModal").addEventListener("click", event => { if (event.target === event.currentTarget) closeAccount(); });
document.getElementById("accountForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  localStorage.setItem("utillitudoAccount", JSON.stringify({ name:data.get("name").trim(), email:data.get("email").trim() }));
  renderAccount();
  showToast("Perfil salvo neste dispositivo.");
});
document.getElementById("logoutAccount").addEventListener("click", () => {
  localStorage.removeItem("utillitudoAccount");
  renderAccount();
  showToast("Perfil removido deste dispositivo.");
});

const menuToggle = document.getElementById("menuToggle");
menuToggle.addEventListener("click", () => {
  const open = document.getElementById("mainNav").classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.getElementById("allCategoriesBtn").addEventListener("click", () => {
  document.getElementById("categorias").scrollIntoView({ behavior:"smooth" });
  if (window.innerWidth <= 800) document.getElementById("mainNav").classList.remove("open");
});

document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  if (window.innerWidth <= 800) document.getElementById("mainNav").classList.remove("open");
}));

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 600), { passive:true });
backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

document.addEventListener("keydown", event => {
  if (event.key === "Escape") { closeFavorites(); closeBagSafe(); closeAccount(); }
});

renderCategories();
renderSection("featured","featuredGrid");
updateFavoriteButtons();
renderFavorites();
renderBag();
initHero();
}
