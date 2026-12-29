# 二手汽车交易平台（SSM）

[99源码网 · 二手汽车交易平台](https://ym.maptoface.com/archives/57784)

平台提供车源浏览、收藏、车辆评估、报价、预约到店和定金记录管理。用户可从车辆详情进入业务表单，管理员在后台维护分类、车源和交易记录。仓库包含 Web 工程、14 张表的结构和一个独立的 Node.js 测试，便于检查车辆详情如何传入定金表单。

## 原系统运行界面

以下四张图来自原项目运行资料。公开版数据库不含原车源、用户信息或交易记录。

![首页新闻资讯卡片](docs/1.jpg)

**首页**　用户可通过顶部导航进入车源列表，或从新闻卡片打开资讯正文。

![资讯页](docs/2.jpg)

**新闻资讯**　详情页展示标题、发布时间和正文。资讯由 NewsController 处理。

![论坛页](docs/3.jpg)

**论坛交流**　帖子详情提供评论入口。论坛内容与定金订单分别管理。

![后台入口](docs/4.jpg)

**管理后台**　管理员通过左侧菜单维护车源、查看预约到店记录和处理评估报价。

## 架构与目录

前台和后台使用 JSP，服务端采用 Spring MVC 5.0.0.RELEASE、MyBatis-Plus 2.3 和 MySQL Connector/J 5.1.38。版本以 pom.xml 为准。

| 路径 | 用途 |
| --- | --- |
| src/main/webapp/front | 用户端首页、车源详情与业务表单 |
| src/main/webapp/jsp | 后台登录及管理页面 |
| src/main/java/com/controller | 车源、评估、报价、预约和定金请求入口 |
| src/main/java/com/service | 业务服务及实现 |
| src/main/resources/mapper | 数据访问映射，定金模块见 DingjinzhifuDao.xml |
| src/main/resources/config.properties | 数据库连接参数 |
| schema.sql | 空库初始化脚本 |
| check.cjs | 独立的 JSP 传值测试 |

## 离线验证车辆切换时的表单取值

安装 Node.js 18 或以上版本，在根目录执行 node check.cjs。脚本从两份 JSP 中提取实际传值片段，使用内存对象代替浏览器存储和页面跳转。预期输出两行。

~~~text
form A01
form B02
~~~

1. 在 src/main/webapp/front/pages/ershouchexinxi/detail.jsp 中，onAcrossTap 把详情对象写到 crossObj，跳转地址带有原版参数 corss=true。两端都沿用这个拼写。
2. dingjinzhifu/add.jsp 在初始化时读取同一个键，逐项赋给 vue.detail。选择 A01 后立即读取，结果是 A01。如果先选 A01，再选 B02，最后才读取，结果是 B02。已打开的表单没有在这个实验中自动刷新。
3. 提交时另行调用 dingjinzhifu/add。订单编号 dingdanbianhao 有唯一索引，ispay 默认未支付。传递车型不能证明订单创建或付款完成。练习改造时可把车辆 ID 放进路由，在服务端重新查价。

## 本地安装

建议使用 JDK 8、Maven 3、Tomcat 9 和 MySQL 5.7，仅在隔离环境运行。不要连接真实支付服务或使用真实个人资料。

1. 创建独立空库，将下面路径替换为自己的路径。最后一条仅用于本机演示，请先替换密码占位符。

~~~sql
CREATE DATABASE car_demo CHARACTER SET utf8;
USE car_demo;
SOURCE D:/demo/car-visit-ssm/schema.sql;
SHOW TABLES;
INSERT INTO users(username,password,role) VALUES ('demo_admin','CHANGE_ME_FIRST','管理员');
~~~

2. 核对 14 张表。在 src/main/resources/config.properties 的本地副本设置 jdbc_url、jdbc_username、jdbc_password。数据库用户只授权给演示库，不要提交密码。
3. 运行 mvn clean package，把 target/jspmin18p.war 放到 Tomcat 的 webapps 并启动。后台访问 http://localhost:8080/jspmin18p/jsp/login.jsp ，前台访问 http://localhost:8080/jspmin18p/front/index.jsp 。
4. 后台使用刚创建的 demo_admin。先添加虚构分类和车源，再回到前台。空库没有轮播图、车源或账号。页面 404 时检查部署名和 Tomcat 日志。原上传目录已排除，若需测试图片，请在展开的应用下准备可写的 upload 目录。

## 联调排错

| 现象 | 检查步骤 |
| --- | --- |
| 前台车源列表为空 | 先确认后台已有测试分类和车辆，再核对应用连接的库名 |
| 定金表单缺少车型 | 从详情页重新进入，检查 crossObj 是否写入，以及跳转参数是否保留 corss=true |
| 表单显示另一辆车 | 检查读取前是否有其他详情页覆盖 crossObj，用独立测试对照两次写入的顺序 |
| 表单有值但后台没有订单 | 核对新增请求是否成功，再按订单编号查询。页面预填只说明前端传值完成 |

## 验证与许可

JDK 17 下 Maven 离线编译通过，共 127 个 Java 文件。Node.js 传值实验通过。未联调 MySQL、Tomcat、真实浏览器多标签或支付。移除了地图密钥及向原开发机目录复制上传文件的操作。旧版账号采用明文比较，请勿开放公网。

自有代码按 [MIT](LICENSE) 授权。原作者注释和第三方声明保留，Layui、Element UI、TinyMCE、UEditor、My97DatePicker 等组件及素材遵从各自许可。

