# SSM 二手汽车交易平台

[99源码网 · 对应项目介绍](https://ym.maptoface.com/archives/57784) ｜ 本仓库免费公开教学源码、空库结构和本地复现实验，官网其他服务另列。

用户在两辆车之间切换时，定金表单从哪里拿到车型？从车辆详情页开始，沿着浏览器存储、表单和控制器跟踪一次选择。演示数据使用虚构车型，不需要支付。

## 界面与角色

用户从车源列表浏览车辆，进入详情后按角色权限使用定金入口。项目还包括车辆评估、报价、预约到店和收藏。下面是原版运行截图，公开库没有导入原车源或用户记录。

![首页新闻资讯卡片](docs/1.jpg)

资讯适合浏览平台公告，论坛提供交流入口。这两个页面与订单分别存储。

![资讯页](docs/2.jpg)
![论坛页](docs/3.jpg)

管理员在后台维护分类、车源、评估和交易记录。截图为原版欢迎页。
![后台入口](docs/4.jpg)

## 复现两次选择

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

## 验证与许可

JDK 17 下 Maven 离线编译通过，共 127 个 Java 文件。Node.js 传值实验通过。未联调 MySQL、Tomcat、真实浏览器多标签或支付。移除了地图密钥及向原开发机目录复制上传文件的操作。旧版账号采用明文比较，请勿开放公网。

自有代码按 [MIT](LICENSE) 授权。原作者注释和第三方声明保留，Layui、Element UI、TinyMCE、UEditor、My97DatePicker 等组件及素材遵从各自许可。

