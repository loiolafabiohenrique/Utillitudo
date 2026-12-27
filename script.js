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
  { id:8, name:"Relógio inteligente smartwatch masculino", category:"Eletrônicos", price:99.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-7r98o-lqjiibci162r12.webp", affiliateUrl:"https://s.shopee.com.br/5frO9W5itT", sections:["bestsellers","new","achadinhos"] },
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
  { id:58, name:"Galaxy Watch9 40mm Creme", category:"Eletrônicos", price:1549.90, originalPrice:2999.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_924196-MLA114323269692_082026-F.webp", affiliateUrl:"https://meli.la/2atmwrX", sections:[] },
  { id:59, name:"Samsung Smart TV 50 Mini LED 4K M75H 26/2027", category:"Eletrônicos", price:2509.90, originalPrice:3799.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_979950-MLA117541235129_092026-F.webp", affiliateUrl:"https://meli.la/1qbAumP", sections:[] },
  { id:60, name:"Babá Eletrônica Monitor 2.4 Sem Fio Zoom Baby On Maxi Baby", category:"Bebês e Crianças", price:212.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_817794-MLA100164895436_122025-F.webp", affiliateUrl:"https://meli.la/2571iQa", sections:[] },
  { id:61, name:"Minigame Infantil Portátil - Patrulha Canina Colorido", category:"Bebês e Crianças", price:75.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_773736-MLA108913242870_032026-F.webp", affiliateUrl:"https://meli.la/26ugTtD", sections:[] },
  { id:62, name:"Creatina Monohidratada 1kg 100% Pura - Dark Lab", category:"Saúde e Bem-estar", price:68.90, originalPrice:159.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_603981-MLA115262802698_082026-F.webp", affiliateUrl:"https://meli.la/1ufULwe", sections:[] },
  { id:63, name:"Creatina Dark Lab Premium Pure em pó Sem sabor x 500g", category:"Saúde e Bem-estar", price:49.90, originalPrice:99.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_734286-MLA115263082370_082026-F.webp", affiliateUrl:"https://meli.la/1p2DmHv", sections:[] },
  { id:64, name:"Creatina 300g Monohidratada Dark Lab Refil Sem Sabor", category:"Saúde e Bem-estar", price:37.90, originalPrice:78.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_719630-MLA117667254225_092026-F.webp", affiliateUrl:"https://meli.la/2GksfFi", sections:[] },
  { id:65, name:"Creatina Soldiers Nutrition Em Pó Sem Sabor X 1kg 2 Un", category:"Saúde e Bem-estar", price:129.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_759021-MLB119849586823_102026-F.webp", affiliateUrl:"https://meli.la/2ZaUivE", sections:[] },
  { id:66, name:"Creme Multirreparador Pele Sensível Cicaplast Baume", category:"Beleza e Cuidados Pessoais", price:75.90, originalPrice:109.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_695558-MLA119937437423_102026-F.webp", affiliateUrl:"https://meli.la/2NFVYv4", sections:[] },
  { id:67, name:"Vestido mais vendido tecido confortavel Envio Rápido com Laço casual ", category:"Moda Feminina", price:39.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134201-820ln-mwrwvo89mg3k7f.webp", affiliateUrl:"https://s.shopee.com.br/6fjwDSO7R3", sections:[] },
  { id:68, name:"Tênis Kappa Pulse Rx Unissex Corrida Conforto", category:"Moda Masculina", price:119.90, originalPrice:229.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_698189-MLB117166353073_092026-F-tnis-kappa-pulse-rx-unissex-corrida-conforto.webp", affiliateUrl:"https://meli.la/1DGtzdw", sections:[] },
  { id:69, name:"Saia Longa Plissada Forrada Rodada Tendencia Moda Premium Evangelica", category:"Moda Feminina", price:25.60, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820mf-moe49a7qy51jfc.webp", affiliateUrl:"https://s.shopee.com.br/40jB324gu7", sections:[] },
  { id:70, name:"Camiseta/Blusa feminina moda fashion tecido duna com elástico ", category:"Moda Feminina", price:36.58, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mcmm114w01dt6a.webp", affiliateUrl:"https://s.shopee.com.br/A00OCAA5QW", sections:[] },
  { id:71, name:"Kit Cobre Leito Colcha Casal 3 Peças Boutis Dupla Face Porta Travesseiro ", category:"Casa e Decoração", price:97.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_696588-MLA107448450169_022026-F.webp", affiliateUrl:"https://meli.la/2C8yNbX", sections:[] },
  { id:72, name:"Kit 6 Cuecas Boxer Lupo Poliamida Sem Costura Box Microfibra", category:"Moda Masculina", price:131.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_797944-MLB82978249605_032025-F-kit-6-cuecas-boxer-lupo-poliamida-sem-costura-box-microfibra.webp", affiliateUrl:"https://meli.la/2r4Qsek", sections:[] },
  { id:73, name:"Kit Cobre Leito Colcha King 3 Peças Boutis Lisas Dupla Face Porta Travesseiro", category:"Casa e Decoração", price:78.90, originalPrice:187.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_841559-MLA107443050739_022026-F.webp", affiliateUrl:"https://meli.la/1JpL2P8", sections:[] },
  { id:74, name:"Short Masculino Bermuda Praia 2 Bolsos Zíper Secagem Rápida", category:"Moda Masculina", price:29.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_913708-MLB79953362788_102024-F-short-masculino-bermuda-praia-2-bolsos-ziper-secagem-rapida.webp", affiliateUrl:"https://meli.la/1EYkbZT", sections:[] },
  { id:75, name:"Tênis Casual Kappa Zenit Masculino Unissex Conforto", category:"Moda Masculina", price:109.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_974922-MLB118087970434_102026-F-tnis-casual-kappa-zenit-masculino-unissex-conforto.webp", affiliateUrl:"https://meli.la/1q9Mfuh", sections:[] },
  { id:76, name:"Camisa Social Masculina Manga Longa", category:"Moda Masculina", price:69.90, originalPrice:89.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_959848-MLB115653979317_082026-F-camisa-social-masculina-manga-longa.webp", affiliateUrl:"https://meli.la/33Lr8gu", sections:[] },
  { id:77, name:"Kit 02 Bermudas Masculina Classic Fit Moda Fitness", category:"Moda Masculina", price:194.90, originalPrice:299.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_842115-MLB119554344912_112026-F-kit-02-bermudas-masculina-classic-fit-moda-fitness-e-casual.webp", affiliateUrl:"https://meli.la/1xxUQsq", sections:[] },
  { id:78, name:"Calça Legging Yoga Flare Wide Leg de treino básica empina bumbum", category:"Moda Feminina", price:68.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820mc-mrugc84p8q9yd3.webp", affiliateUrl:"https://s.shopee.com.br/Lpshvhi3A", sections:[] },
  { id:79, name:"Camiseta Oversized Plus Size 100% Algodão Lisa Streetwear", category:"Moda Masculina", price:45.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_903539-MLB114330251977_072026-F-camiseta-oversized-plus-size-100-algodo-lisa-streetwear.webp", affiliateUrl:"https://meli.la/2NQKSE2", sections:[] },
  { id:80, name:"Kit Tela Monitor Lcd 4,3 + Câmera De Ré Automotiva", category:"Eletrônicos", price:143.90, originalPrice:179.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_729729-MLA114824007042_082026-F.webp", affiliateUrl:"https://meli.la/1CYdJ6d", sections:[] },
  { id:81, name:"Protetor Eletrônico 500VA MM Para PC Gamer", category:"Eletrônicos", price:115.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_758487-MLA96111469367_102025-F.webp", affiliateUrl:"https://meli.la/2zAsoAu", sections:[] },
  { id:82, name:"Smartphone OPPO Reno 16 5G, 256GB, 8GB RAM Física, 16GB RAM Virtual, Bateria 6000 mAh", category:"Celulares e Acessórios", price:4464.00, originalPrice:5899.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_972552-MLA114324872016_082026-F.webp", affiliateUrl:"https://meli.la/1Jmew4u", sections:[] },
  { id:83, name:"Smartphone OPPO A6t 5g 256gb, 8GB RAM Física e 16GB RAM", category:"Celulares e Acessórios", price:1661.00, originalPrice:1899.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_601761-MLA108437886641_032026-F.webp", affiliateUrl:"https://meli.la/1zPjFdX", sections:[] },
  { id:84, name:"Tela Compatível A06 4G e A065 Top + Brinde / Frontal Display Lcd", category:"Celulares e Acessórios", price:63.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_992625-MLA116255101372_092026-F.webp", affiliateUrl:"https://meli.la/212sSt3", sections:[] },
  { id:85, name:"Tela Compatível Moto G05 Moto G15 Moto G15 Power Moto E15", category:"Celulares e Acessórios", price:64.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_820653-MLA117866994207_092026-F.webp", affiliateUrl:"https://meli.la/1NEstYP", sections:[] },
  { id:86, name:"Mouse Recarregável Bluetooth Wireless Ergonômico Óptico", category:"Informática", price:20.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_698387-MLA112152526650_062026-F.webp", affiliateUrl:"https://meli.la/1ynPFqi", sections:[] },
  { id:87, name:"Impressora Multifuncional Brother DCP-T436W Tanque de Tinta", category:"Informática", price:719.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_966546-MLA99465508236_112025-F.webp", affiliateUrl:"https://meli.la/2s1RSdi", sections:[] },
  { id:88, name:"Notebook Positivo Vision C15M Minitela Celeron 8GB 128GB", category:"Informática", price:2097.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_947636-MLA120612627266_112026-F.webp", affiliateUrl:"https://meli.la/1nV3QrE", sections:[] },
  { id:89, name:"Estátua Decorativa Livro Moderno Enfeite Rack Sala Estante", category:"Casa e Decoração", price:52.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_760231-MLB91189576926_092025-F-estatua-decorativa-livro-moderno-enfeite-rack-sala-estante.webp", affiliateUrl:"https://meli.la/2ASdbUp", sections:[] },
  { id:90, name:"Espelho Para Banheiro Decorativo Redondo 60cm Com Suporte", category:"Casa e Decoração", price:74.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_983454-MLB74180448856_012024-F-espelho-para-banheiro-decorativo-redondo-60cm-com-suporte.webp", affiliateUrl:"https://meli.la/1Yau1sG", sections:[] },
  { id:91, name:"Kit 100 Placas Ripadas Mdf 45x10cm Decoração Painel Sala", category:"Casa e Decoração", price:165.90, originalPrice:212.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_790320-MLB104305978388_012026-F-kit-100-placas-ripadas-mdf-45x10cm-decoraco-painel-sala.webp", affiliateUrl:"https://meli.la/25dkTnb", sections:[] },
  { id:92, name:"Jogo De Panelas Induçao Antiaderente Cerâmica 10 Peças", category:"Cozinha e Utensílios", price:334.90, originalPrice:469.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_759016-MLA97124665410_112025-F.webp", affiliateUrl:"https://meli.la/1cXsz6g", sections:[] },
  { id:93, name:"Tapete De Pia Mágico Escorredor De Louças Alta Absorção 40x50 Antiderrapante", category:"Cozinha e Utensílios", price:24.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_997367-MLA112398368343_052026-F.webp", affiliateUrl:"https://meli.la/1akbJjJ", sections:[] },
  { id:94, name:"Jogo De Panelas Teflon Antiaderente 8 Peças Tampa De Vidro", category:"Cozinha e Utensílios", price:138.60, originalPrice:199.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_702426-MLB108957497515_032026-F-jogo-de-panelas-teflon-antiaderente-8-pecas-tampa-de-vidro.webp", affiliateUrl:"https://meli.la/1Eab6Bc", sections:[] },
  { id:95, name:"Fritadeira Sem Óleo Air Fryer 6L Mondial 1900W ", category:"Eletrodomésticos", price:432.90, originalPrice:619.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_714228-MLA100256238521_122025-F.webp", affiliateUrl:"https://meli.la/2ihy429", sections:[] },
  { id:96, name:"Panela De Pressão Elétrica 6 L Mastersteam Inox Midea Cor Cinza", category:"Eletrodomésticos", price:459.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_762773-MLA99426331270_112025-F.webp", affiliateUrl:"https://meli.la/1TRLw2G", sections:[] },
  { id:97, name:"Liquidificador Turbo Mondial 1100W L-1100 RI", category:"Eletrodomésticos", price:148.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_643579-MLA99970697855_112025-F.webp", affiliateUrl:"https://meli.la/24gPJod", sections:[] },
  { id:98, name:"Regata Feminina Poliamida Premium Forrada Alça Larga", category:"Moda Feminina", price:44.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_827207-MLB95333775301_102025-F-regata-feminina-poliamida-premium-forrada-alca-larga-moda.webp", affiliateUrl:"https://meli.la/31jM8z5", sections:[] },
  { id:99, name:"Roupa De Academia Conjunto Moda Fitness Feminino Calça E Top", category:"Moda Feminina", price:52.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_992742-MLB117206536873_092026-F-roupa-de-academia-conjunto-moda-fitness-feminino-calca-e-top.webp", affiliateUrl:"https://meli.la/1wEacQB", sections:[] },
  { id:100, name:"Kit Camisola Amamentação Com Robe Pós Parto", category:"Moda Feminina", price:75.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_806446-MLB110550282665_042026-F-kit-camisola-amamentaco-com-robe-pos-parto.webp", affiliateUrl:"https://meli.la/2pWpaYF", sections:[] },
  { id:101, name:"Camisa Masculina Texturizada Estilosas", category:"Moda Masculina", price:44.98, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_621726-MLB106596121845_022026-F-camisa-masculina-texturizada-estilosas.webp", affiliateUrl:"https://meli.la/1QXmp2Y", sections:[] },
  { id:102, name:"Bermuda Masculina Tactel Short Academia Treino", category:"Moda Masculina", price:34.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_923390-MLB118933210475_102026-F-bermuda-masculina-tactel-short-academia-treino-plus-size-g3.webp", affiliateUrl:"https://meli.la/1rXT2Mu", sections:[] },
  { id:103, name:"Kit 10 Cuecas Boxer Lupo Algodão Confortável Box Original", category:"Moda Masculina", price:175.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_753249-MLB84466321970_052025-F-kit-10-cuecas-boxer-lupo-algodo-confortavel-box-original.webp", affiliateUrl:"https://meli.la/2tJcnj1", sections:[] },
  { id:104, name:"Kit 18 Ventosas Com Bomba Ventosaterapia Massoterapia Zenai", category:"Beleza e Cuidados Pessoais", price:149.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_609835-MLA99258401646_112025-F.webp", affiliateUrl:"https://meli.la/1fN8kxZ", sections:[] },
  { id:105, name:"Kit Pro Minoxi Advanced 120ml + Derma Roller Barba E Cabelo", category:"Beleza e Cuidados Pessoais", price:63.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_977883-MLA112909963316_072026-F.webp", affiliateUrl:"https://meli.la/2WJzH5h", sections:[] },
  { id:106, name:"Peeling De Diamante Portatil A Vacuo Dermoabrasão Sucção", category:"Beleza e Cuidados Pessoais", price:133.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_628483-MLA121080933355_112026-F.webp", affiliateUrl:"https://meli.la/1TawitD", sections:[] },
  { id:107, name:"Inalador Nebulizador Para Asma E Bronquite Adulto E Infantil Usb ", category:"Saúde e Bem-estar", price:76.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_655923-MLB120518035498_112026-F.webp", affiliateUrl:"https://meli.la/1tj8zuB", sections:[] },
  { id:108, name:"CÚRCUMA 130mg + COLÁGENO Tipo Ii 45mg", category:"Saúde e Bem-estar", price:47.29, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_747470-MLA123669025431_122026-F.webp", affiliateUrl:"https://meli.la/2aCCebi", sections:[] },
  { id:109, name:"VITAMINA B12 Metilcobalamina - Fórmula com Máxima Pureza e Concentração - 30 Doses", category:"Saúde e Bem-estar", price:42.77, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_680174-MLA114764067791_072026-F.webp", affiliateUrl:"https://meli.la/2CHnf7P", sections:[] },
  { id:110, name:"Conjunto Feminino Academia Top Short Duplo Cintura Alta", category:"Esportes e Fitness", price:73.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_964226-MLB113050028355_062026-F-conjunto-feminino-academia-top-short-duplo-cintura-alta.webp", affiliateUrl:"https://meli.la/1YAdRV3", sections:[] },
  { id:111, name:"Kit 4 Camisas Dry Fit Academia Esportiva Com Proteção Uv", category:"Esportes e Fitness", price:99.99, originalPrice:189.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_971879-MLB87687576796_072025-F-kit-4-camisas-dry-fit-academia-esportiva-com-proteco-uv.webp", affiliateUrl:"https://meli.la/1Cz4ZNz", sections:[] },
  { id:112, name:"Calça Legging Lupo Fitness Não Fica Transparente", category:"Esportes e Fitness", price:135.99, originalPrice:228.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_971787-MLB119735418090_112026-F-calca-legging-lupo-fitness-no-fica-transparente-compresso.webp", affiliateUrl:"https://meli.la/2d5bHGH", sections:[] },
  { id:113, name:"Manta Bidim Geotexil 100m2 P/ Drenagem Amanco (drena Solo)", category:"Ferramentas e Construção", price:454.90, originalPrice:499.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_680420-MLA112429100966_062026-F.webp", affiliateUrl:"https://meli.la/2rNmuj1", sections:[] },
  { id:114, name:"Manta Térmica Ráfia P/ Telhado Duas Face 50m2 Disfoil", category:"Ferramentas e Construção", price:244.99, originalPrice:null, marketplace:"", image:"https://http2.mlstatic.com/D_NQ_NP_2X_949860-MLA112395186016_062026-F.webp", affiliateUrl:"https://meli.la/2rMm4HY", sections:[] },
  { id:115, name:"Kit Vibrador Concreto Com Mangote 1,5m x 35mm 1100W", category:"Ferramentas e Construção", price:289.90, originalPrice:369.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_903911-MLA100041284191_122025-F.webp", affiliateUrl:"https://meli.la/2LfdeUg", sections:[] },
  { id:116, name:"Central Multimídia Universal Mp5 1 Din 7 C/ Espelhamento Via Cabo", category:"Automotivo", price:192.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_970576-MLA112932808965_062026-F.webp", affiliateUrl:"https://meli.la/1UT92XF", sections:[] },
  { id:117, name:"Módulo Amplificador Taramps DS 800X4 800W RMS", category:"Automotivo", price:359.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_633486-MLA99451840668_112025-F.webp", affiliateUrl:"https://meli.la/1SLUfLx", sections:[] },
  { id:118, name:"Auto Rádio MP3 H-Tech HT-1023 Bluetooth USB SD FM Controle Remoto", category:"Automotivo", price:59.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_948834-MLA99443346554_112025-F.webp", affiliateUrl:"https://meli.la/32YR4je", sections:[] },
  { id:119, name:"Carrinho Controle Remoto Rally Jipe Max Carro Grande Bateria Recarregavel", category:"Brinquedos e Jogos", price:69.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_725150-MLA112600319145_062026-F.webp", affiliateUrl:"https://meli.la/2trkYm6", sections:[] },
  { id:120, name:"Blocos Magnéticos de Montar Camewin para Crianças, 65 Peças", category:"Brinquedos e Jogos", price:137.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_647671-MLA99991088687_112025-F.webp", affiliateUrl:"https://meli.la/24cvgr4", sections:[] },
  { id:121, name:"Kit Raquete Pega Bola Bateu Pegou com 2 Raquetes e Bola", category:"Brinquedos e Jogos", price:29.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_815684-MLA112724426646_062026-F.webp", affiliateUrl:"https://meli.la/1X6An2B", sections:[] },
  { id:122, name:"Cadeira De Descanso Musical KaBaby Bebê Balanço Vibratória", category:"Bebês e Crianças", price:254.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_685947-MLA109363931978_042026-F.webp", affiliateUrl:"https://meli.la/2FuCNbn", sections:[] },
  { id:123, name:"Kit 9 Peças Body Bebê Menino Verão Algodão Roupas Full", category:"Bebês e Crianças", price:100.75, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_928620-MLB99637869921_112025-F-kit-9-pecas-body-beb-menino-vero-algodo-roupas-full.webp", affiliateUrl:"https://meli.la/1VR4udw", sections:[] },
  { id:124, name:"Fralda Babysec Galinha Pintadinha Premium P 34 Unids", category:"Bebês e Crianças", price:53.19, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_726670-MLA99930201453_112025-F.webp", affiliateUrl:"https://meli.la/1vkRvq1", sections:[] },
  { id:125, name:"Lâmina De Tosa Pet Profissional 10,30 Ou 40 Aço Bahwolf", category:"Pet Shop", price:119.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_706510-MLB111623401732_062026-F-lmina-de-tosa-pet-profissional-1030-ou-40-aco-bahwolf.webp", affiliateUrl:"https://meli.la/2P13KU3", sections:[] },
  { id:126, name:"Soprador Secador 10. Pet Shop Banho E Tosa Profissional", category:"Pet Shop", price:398.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_963653-MLA97119122696_112025-F.webp", affiliateUrl:"https://meli.la/32xajik", sections:[] },
  { id:127, name:"Kit Chapéu E Bandana Fantasia Festa Aniversário Pet Cachorro", category:"Pet Shop", price:45.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_707241-MLB120563022609_102026-F-kit-chapeu-e-bandana-fantasia-festa-aniversario-pet-cachorro.webp", affiliateUrl:"https://meli.la/2G9sw83", sections:[] },
  { id:128, name:"Papel Decalque Waterslide para Impressora Jato de Tinta A4", category:"Papelaria e Escritório", price:77.60, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_787350-MLA99470507502_112025-F.webp", affiliateUrl:"https://meli.la/33yPgHv", sections:[] },
  { id:129, name:"Fragmentadora de Papel Eletrica Automática Trituradora Picotadora", category:"Papelaria e Escritório", price:179.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_805363-MLA96724934281_102025-F.webp", affiliateUrl:"https://meli.la/1bJE36j", sections:[] },
  { id:130, name:"Suporte Organizador De Documentos Papéis E Arquivos A4", category:"Papelaria e Escritório", price:69.80, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_605252-MLA113477914795_062026-F.webp", affiliateUrl:"https://meli.la/1V9TkS6", sections:[] },
  { id:131, name:"Kit 3 Vasos Polietileno Para Plantas Decorativo Cone Bacia", category:"Jardim e Lazer", price:78.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_984140-MLB77296337067_062024-F-kit-3-vasos-polietileno-para-plantas-decorativo-cone-bacia.webp", affiliateUrl:"https://meli.la/1D6uEqz", sections:[] },
  { id:132, name:"Tapete Grama Sintetica Decorativa 12mm Casa Flor Artificial", category:"Jardim e Lazer", price:73.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_643060-MLB84801975469_052025-F-tapete-grama-sintetica-decorativa-12mm-casa-flor-artificial.webp", affiliateUrl:"https://meli.la/2tr1gAR", sections:[] },
  { id:133, name:"Mangueira Dreno Cristal Ar Condicionado 1/2 X 1,5mm 50metros", category:"Jardim e Lazer", price:135.50, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_667669-MLB123895058351_122026-F.webp", affiliateUrl:"https://meli.la/2jxiyj1", sections:[] },
  { id:134, name:"Doppler Fetal Sonar Batimento Bebe Ultrassom + Gel Cor Rosa", category:"Acessórios e Utilidades", price:47.53, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_685568-MLA110262191466_052026-F.webp", affiliateUrl:"https://meli.la/1oGTexg", sections:[] },
  { id:135, name:"Gaveteiro Organizador 4 Gavetas Multiuso Reforçado Grande", category:"Acessórios e Utilidades", price:65.24, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_998215-MLB118962893708_112026-F-gaveteiro-organizador-4-gavetas-multiuso-reforcado-grande.webp", affiliateUrl:"https://meli.la/1bR3RPG", sections:[] },
  { id:136, name:"Pegador Para Carne Pinça Churrasco Bbq Profissional 45cm", category:"Acessórios e Utilidades", price:59.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_843120-MLA111085602746_052026-F.webp", affiliateUrl:"https://meli.la/2MeTnx4", sections:[] },
  { id:137, name:"Kit 10 Potes 1 Litro Transparente Marmita Fitness Bpa Free Tampa Hermética", category:"Ofertas e Promoções", price:29.90, originalPrice:55.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_748154-MLA114700023633_072026-F.webp", affiliateUrl:"https://meli.la/2o8ZGPc", sections:[] },
  { id:138, name:"Kit 9 Pares Meias Puma Algodão Sapatilha Invisível Original", category:"Ofertas e Promoções", price:69.90, originalPrice:199.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_872253-MLB96642336275_102025-F-kit-9-pares-meias-puma-algodo-sapatilha-invisivel-original.webp", affiliateUrl:"https://meli.la/1u3d8zT", sections:[] },
  { id:139, name:"Kit 12 Potes 1 Litro Transparente Marmita Fitness Bpa Free Tampa Hermética", category:"Ofertas e Promoções", price:39.90, originalPrice:79.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_936054-MLA113731333978_072026-F.webp", affiliateUrl:"https://meli.la/1RPVkDi", sections:[] },
  { id:140, name:"1 Mini DisplayPort Macho x 1 VGA 15 Pinos Fêmea. Tamanho: 15cm.", category:"Eletrônicos", price:99.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/13f465ef0f3af15876996a4857beaddb.webp", affiliateUrl:"https://s.shopee.com.br/9fNY6ZIj5s", sections:[] },
  { id:141, name:"H'MASTON AM57 Caixinha De Som Bluetooth Caixa De Som Bluetooth Portátil", category:"Eletrônicos", price:67.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820m0-mrv2c7fd143o1b.webp", affiliateUrl:"https://s.shopee.com.br/9KkhiAApGJ", sections:[] },
  { id:142, name:"Fone De Ouvido Bluetooth TWS Pro 3 Com Estojo Carregador Compatível Android iOS", category:"Eletrônicos", price:60.00, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-miby94umzrib4a.webp", affiliateUrl:"https://s.shopee.com.br/9ARHW1y9Gu", sections:[] },
  { id:143, name:"LG B220 Celular Bluetooth Original 2G GSM 2 Chip Telefone Com Lanterna", category:"Celulares e Acessórios", price:139.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820m1-mu4fgnba0c8zaa.webp", affiliateUrl:"https://s.shopee.com.br/115Zn9H8eu", sections:[] },
  { id:144, name:"B220 CELULAR Simples Para Idosos Ou Rural 2G", category:"Celulares e Acessórios", price:124.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-81zvp-mmunba815hc113.webp", affiliateUrl:"https://s.shopee.com.br/6q3MjxsAFC", sections:[] },
  { id:145, name:"Capinha Case Premium Space + Película Para Xiaomi Redmi 13C", category:"Celulares e Acessórios", price:22.50, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lveu79yswqzk5d.webp", affiliateUrl:"https://s.shopee.com.br/3LTUZhWFOG", sections:[] },
  { id:146, name:"Netbook Positivo Mobo S7 Notebook Laptop Com Cartão Sd De 32gb Win7 Wi-fi", category:"Informática", price:349.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mfu4eha6zi11d2.webp", affiliateUrl:"https://s.shopee.com.br/9pgyJn8GYY", sections:[] },
  { id:147, name:"Porta Notebook Personalizada | Proteção, Qualidade e Estilo", category:"Informática", price:33.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mht2dp7z9f5y61.webp", affiliateUrl:"https://s.shopee.com.br/5frPMIG26S", sections:[] },
  { id:148, name:"Mochila Olympikus Casual Notebook Escolar Trabalho", category:"Informática", price:149.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-82608-mm7ujdv616a719.webp", affiliateUrl:"https://s.shopee.com.br/6L769e1bLp", sections:[] },
  { id:149, name:"Cortina de Luz LED Branco Quente 3x3 m ou 4x3 m USB com Controle Remoto e 8 Modos", category:"Casa e Decoração", price:25.59, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rdxa-ly58kn0dlmr881.webp", affiliateUrl:"https://s.shopee.com.br/A00OWb4Fhv", sections:[] },
  { id:150, name:"Papel de Parede Madeira 3D 5m x 45cm Autoadesivo", category:"Casa e Decoração", price:14.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lu-mnno4m7wiayo70.webp", affiliateUrl:"https://s.shopee.com.br/1qegnfp3jB", sections:[] },
  { id:151, name:"10 azevinho artificial de natal,holly berry vermelho natalino", category:"Casa e Decoração", price:42.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mgazcd1z7sp1d4.webp", affiliateUrl:"https://s.shopee.com.br/9ARHXMZLqm", sections:[] },
  { id:152, name:"Misturador Rotativo de Cozinha Manteiga", category:"Cozinha e Utensílios", price:5.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7qvdi-ljnkxgfpzpxh28.webp", affiliateUrl:"https://s.shopee.com.br/6VQWMaKLGh", sections:[] },
  { id:153, name:"Sifão Sanfonado Preto Ajustável Extensivo Flexível Pia ", category:"Cozinha e Utensílios", price:17.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m0ogc2n2ryip6d.webp", affiliateUrl:"https://s.shopee.com.br/8poR8xrMsA", sections:[] },
  { id:154, name:"Mini Liquidificador Portátil Shake Take Juice Cup 6 Lâminas Recarregável", category:"Cozinha e Utensílios", price:45.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lqkdzeerd9un2b.webp", affiliateUrl:"https://s.shopee.com.br/20y70Ux12l", sections:[] },
  { id:155, name:"Sanduicheira Grill Antiaderente Black Kian 110v / 220v", category:"Eletrodomésticos", price:60.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-82613-mkwrhezmhq0xec.webp", affiliateUrl:"https://s.shopee.com.br/W9JDpEFWW", sections:[] },
  { id:156, name:"Micro-ondas Midea Mastercook 20L Branco 127V", category:"Eletrodomésticos", price:499.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-825b9-mqot0k65jdhd23.webp", affiliateUrl:"https://s.shopee.com.br/5qApZmTZ0d", sections:[] },
  { id:157, name:"Máquina de Lavar Electrolux 15kg Branca Essential Care com Cesto", category:"Eletrodomésticos", price:1949.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rfgx-m9yiuyct4ugc5e.webp", affiliateUrl:"https://s.shopee.com.br/9Kkhkh8vvS", sections:[] },
  { id:158, name:"Kit ate 2 Cinta Modeladora Feminina Pala Cintura Alta Reduz Barriga Empina Bumbum", category:"Moda Feminina", price:24.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-825ad-muhydkaiqex156.webp", affiliateUrl:"https://s.shopee.com.br/5VXzBpJ9VX", sections:[] },
  { id:159, name:"Vestido Feminino Curto Rodado Camponesa Alcinha Estampado", category:"Moda Feminina", price:57.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mhkgczey3h8h38.webp", affiliateUrl:"https://s.shopee.com.br/7VJ3Zc8Zca", sections:[] },
  { id:160, name:"Camisa Cropped Feminina Manga Longa Social Casual ", category:"Moda Feminina", price:49.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m3rubkn5fned26.webp", affiliateUrl:"https://s.shopee.com.br/5frPOOKmiq", sections:[] },
  { id:161, name:"Camiseta Masculina Streetwear Original 100% Algodão ", category:"Moda Masculina", price:69.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134201-7r98o-mbdytpo06sc9d3.webp", affiliateUrl:"https://s.shopee.com.br/BWSqOU1kW", sections:[] },
  { id:162, name:"Camiseta Masculina 100% Algodão Paris Torre Listras Camisa Casual Manga Curta", category:"Moda Masculina", price:79.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mbzuxxxbx7s746.webp", affiliateUrl:"https://s.shopee.com.br/6AnfzUIlj0", sections:[] },
  { id:163, name:"KIT CAMISETA DRY FIT E SHORT TACTEL BMW- Qualidade Premium", category:"Moda Masculina", price:139.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mhaksyitl8n918.webp", affiliateUrl:"https://s.shopee.com.br/qm9dodtej", sections:[] },
  { id:164, name:"Kit 2 Óleos Extraordinário Elseve 100ml Nutrição Profunda", category:"Beleza e Cuidados Pessoais", price:69.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ly-mw64h30g6cchb9.webp", affiliateUrl:"https://s.shopee.com.br/60UFnOIYG8", sections:[] },
  { id:165, name:"MEGA HIDRATAÇÃO OURO MARROQUINO EFEITO TEIA | ANTIFRIZZ", category:"Beleza e Cuidados Pessoais", price:39.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-8259h-mvrwlketvcw589.webp", affiliateUrl:"https://s.shopee.com.br/5Av8nvkVUs", sections:[] },
  { id:166, name:"Mimo para o seu Cabelo - Exclusivo da Nevita", category:"Beleza e Cuidados Pessoais", price:199.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m9esahwbl4xl4e.webp", affiliateUrl:"https://s.shopee.com.br/9KkhliN0sP", sections:[] },
  { id:167, name:"Ksm-66 60 Caps Sono, Cansaço, Estresse, Energia, Equilíbrio e Bem-Estar Natural", category:"Saúde e Bem-estar", price:42.00, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lx-mraiwk12madj51.webp", affiliateUrl:"https://s.shopee.com.br/5VXzCmzB2c", sections:[] },
  { id:168, name:"Kit 3 Gummy Original Hair + Vitamina C + D Bem-estar e beleza", category:"Saúde e Bem-estar", price:142.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820le-ms1dmwnf1w5ja8.webp", affiliateUrl:"https://s.shopee.com.br/9Kkhlu0ZDX", sections:[] },
  { id:169, name:"Melatonina com Triptofano 1000mg 60 Comprimidos Maracujá", category:"Saúde e Bem-estar", price:59.00, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lh-mwwdryr1bjeq0b.webp", affiliateUrl:"https://s.shopee.com.br/6VQWOnMGYf", sections:[] },
  { id:170, name:"Whey Protein 900g Muito Barato Bom e Saboroso", category:"Esportes e Fitness", price:39.89, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lb-mw2xrzwxrugxba.webp", affiliateUrl:"https://s.shopee.com.br/W9JFrTU7u", sections:[] },
  { id:171, name:"Kit 23 Alimentos em Pó 100g Cada Natural Energia Força e Treino Fitness Uso Diário e Prático", category:"Esportes e Fitness", price:124.99, originalPrice:null, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-820la-mtzar1u4n4si7b.webp", affiliateUrl:"https://s.shopee.com.br/8VBapDBq84", sections:[] },
  { id:172, name:"Bicicleta Bike Ergometrica Spinning Academia Fitness Profissional 120kg", category:"Esportes e Fitness", price:489.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m8dq90menppta0.webp", affiliateUrl:"https://s.shopee.com.br/4B2bfXTWMl", sections:[] },
  { id:173, name:"Bateria Makita 18V 3.0Ah para Ferramentas Elétricas Makita 18V ", category:"Ferramentas e Construção", price:449.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rd4l-lvkiecvpwjnae3.webp", affiliateUrl:"https://s.shopee.com.br/5qApen5TPC", sections:[] },
  { id:174, name:"Caixa de Ferramentas Grande Reforçada Caixa para guardar ferramentas", category:"Ferramentas e Construção", price:22.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134201-820m6-mv1vraixhc025d.webp", affiliateUrl:"https://s.shopee.com.br/8poRFL3Ol1", sections:[] },
  { id:175, name:"40 Peças / 46 Peças Jogo De Chave Catraca Caixa De Ferramentas", category:"Ferramentas e Construção", price:29.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820l9-mqt86n8incape7.webp", affiliateUrl:"https://s.shopee.com.br/8fV13A0ngI", sections:[] },
  { id:176, name:"Amplificador Taramps T12000 Chipeo 12000W Rms", category:"Automotivo", price:2849.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rd62-m7qjis8m9ky5e9.webp", affiliateUrl:"https://s.shopee.com.br/6L76H11mku", sections:[] },
  { id:177, name:"Alto Falante Qvs 12 250rms Woofer Medio Grave", category:"Automotivo", price:239.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-825bc-mr7n8kyl5bsxbd.webp", affiliateUrl:"https://s.shopee.com.br/3VmutveP9h", sections:[] },
  { id:178, name:"Super Tweeter Musicall Tm 400 Trio 300w St 400 Preto St400", category:"Automotivo", price:149.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820le-mp2evt0isa2t5f.webp", affiliateUrl:"https://s.shopee.com.br/4fysIDryzd", sections:[] },
  { id:179, name:"Bicicleta Infantil Aro 12 Freio Tambor 1 Marcha Cestinha Nathor C/ Rodinha Menina", category:"Brinquedos e Jogos", price:199.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134201-820lg-mqyemhwtko3o9e.webp", affiliateUrl:"https://s.shopee.com.br/9V483EFAG0", sections:[] },
  { id:180, name:"Lança Bolhas Sabão Automático Brinquedo Infantil Menino Menina", category:"Brinquedos e Jogos", price:22.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820me-mowqrc9hs6bpfa.webp", affiliateUrl:"https://s.shopee.com.br/8fV13lPace", sections:[] },
  { id:181, name:"Kit 48 Carrinhos com Fricção de Lata Metálica Coloridos", category:"Brinquedos e Jogos", price:65.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mddjirck6er6d1.webp", affiliateUrl:"https://s.shopee.com.br/2VuNiWFm6F", sections:[] },
  { id:182, name:"Fralda Pampers Confort Sec Jumbo Plus G com 128un", category:"Bebês e Crianças", price:169.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rblv-lmyra1bqmje1f0.webp", affiliateUrl:"https://s.shopee.com.br/6fjwgJrwkH", sections:[] },
  { id:183, name:"Creme Multifuncional #Todecachinho Baby Salon Line", category:"Bebês e Crianças", price:13.59, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-8258f-muxm02vlhzpc79.webp", affiliateUrl:"https://s.shopee.com.br/9KkhrJayGA", sections:[] },
  { id:184, name:"Toalha Umedecida Meu Bebê Ultra 500 Folhas", category:"Bebês e Crianças", price:54.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rdw7-lz575a3eoft2f3.webp", affiliateUrl:"https://s.shopee.com.br/Lpt8qtwhY", sections:[] },
  { id:185, name:"600 Adesivos Pet Coleção Mini Penteado Pet Shop Laço Banho E Tosa Aplique Cães e Gatos", category:"Pet Shop", price:16.89, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mbjr3qj8lp4oad.webp", affiliateUrl:"https://s.shopee.com.br/40jBVhTwpO", sections:[] },
  { id:186, name:"Kit Banho a Seco Pet Clean Sem Enxague 500ml + Perfume Colonia ", category:"Pet Shop", price:27.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-825a9-mqux2gztw4jn3d.webp", affiliateUrl:"https://s.shopee.com.br/2qXE7dSS0y", sections:[] },
  { id:187, name:"Chuveirinho Com Aquecedor Banho E Tosa Ducha Pet Shop Lorenzetti ", category:"Pet Shop", price:453.19, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/24d5d3df07278999ae913b9fcf9fc7bb.webp", affiliateUrl:"https://s.shopee.com.br/2LaxWtLVjc", sections:[] },
  { id:188, name:"Pistola De Cola Quente Pequena Bivolt + 10 Bastões De Cola Quente Fino", category:"Papelaria e Escritório", price:19.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ln-mrbvaxurr1mv50.webp", affiliateUrl:"https://s.shopee.com.br/W9JLdTa67", sections:[] },
  { id:189, name:"Pasta Sanfonada Com 12 Divisórias ou Pasta Prancheta Tamanho A4", category:"Papelaria e Escritório", price:11.89, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m3njv00ndrugd2.webp", affiliateUrl:"https://s.shopee.com.br/2VuNjOB9Ep", sections:[] },
  { id:190, name:"30 Adesivos de Mini Tubete 8cm Personalizado Peppa Pig", category:"Papelaria e Escritório", price:19.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7qukw-lfird7jocq0r2e.webp", affiliateUrl:"https://s.shopee.com.br/7fcTszbS5s", sections:[] },
  { id:191, name:"Afasta Espanta Cobra Aranhas E Escorpiões Repelente da mutant", category:"Jardim e Lazer", price:119.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-maozwf74cr9581.webp", affiliateUrl:"https://s.shopee.com.br/5LEZ6z8bsa", sections:[] },
  { id:192, name:"Kit 2 Dimy Esterco de Galinha 1kg Cada Adubo Orgânico Para Horta Jardim", category:"Jardim e Lazer", price:58.89, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134275-820mg-mth8eicjm3urbd.webp", affiliateUrl:"https://s.shopee.com.br/7AgDIU6r2C", sections:[] },
  { id:193, name:"Leve 5 Adubos Dimy NPK 04-14-08 Líquido 120ml Cada", category:"Jardim e Lazer", price:68.89, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134275-820m7-mth8egtm1jpc33.webp", affiliateUrl:"https://s.shopee.com.br/7fcTtTywbR", sections:[] },
  { id:194, name:"Guarda-Chuva Transparente Grande Reforçado Anti Vento 8 Varetas", category:"Acessórios e Utilidades", price:24.99, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-820mg-mnivz3e26tc256.webp", affiliateUrl:"https://s.shopee.com.br/60UFudUlcl", sections:[] },
  { id:195, name:"Super Guarda Chuva Sombrinha Dupla Face Com Proteção Solar UV ", category:"Acessórios e Utilidades", price:22.99, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-81z1k-mezt93deoi6f71.webp", affiliateUrl:"https://s.shopee.com.br/4VfS7ztIvr", sections:[] },
  { id:196, name:"Boné Masculino Esporte Pesca Aba Curva Bad Fish Verde Oliva", category:"Acessórios e Utilidades", price:64.90, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/sg-11134201-7qvev-lja8j5lw3bie77.webp", affiliateUrl:"https://s.shopee.com.br/8fV15nj5U8", sections:[] },
  { id:197, name:"Fone de Ouvido Bluetooth 5.0 Sem Fio Headset Bateria de Longa Duração", category:"Ofertas e Promoções", price:45.90, originalPrice:78.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-820ls-mwx090l5zbwj5c.webp", affiliateUrl:"https://s.shopee.com.br/6q3MuVf6sj", sections:[] },
  { id:198, name:"Tela Projetor 72 (120x100cm) Premium Fosca + Cordão", category:"Ofertas e Promoções", price:119.90, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-81ztc-mjqxrd4k38xv13.webp", affiliateUrl:"https://s.shopee.com.br/W9JN3lF8J", sections:[] },
  { id:199, name:"Panettone Lindt Gotas de Chocolate 400g", category:"Ofertas e Promoções", price:99.90, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-81z1k-mf8jc4m971fp4a.webp", affiliateUrl:"https://s.shopee.com.br/7AgDJPshq3", sections:[] }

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
