---
title: "PLUGGABLE COMPONENT FRAMEWORK"
description: "Khung thành phần cắm được"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Knowledge Level — cấp tri thức</span><span class=\"nav-en\">KNOWLEDGE LEVEL</span></span>"
  link: "/ch16/knowledge-level"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cấu trúc nên chặt chẽ đến đâu?</span><span class=\"nav-en\">How Restrictive Should a Structure Be?</span></span>"
  link: "/ch16/how-restrictive-should-a-structure-be"
---

<BiHeading anchor="pluggable-component-framework" en="PLUGGABLE COMPONENT FRAMEWORK" vi="Khung thành phần cắm được" />

<Parallel>
<template #en>

Opportunities arise in a very mature model that is deep and distilled. A PLUGGABLE COMPONENT FRAMEWORK usually only comes into play after a few applications have already been implemented in the same domain.

</template>
<template #vi>

Cơ hội xuất hiện trong một model rất trưởng thành, sâu sắc và được chưng cất kỹ. Một KHUNG THÀNH PHẦN CẮM ĐƯỢC thường chỉ phát huy tác dụng sau khi đã có vài ứng dụng được triển khai trong cùng một miền bài toán.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

When a variety of applications have to interoperate, all based on the same abstractions but designed independently, translations between multiple BOUNDED CONTEXTS limit integration. A SHARED KERNEL is not feasible for teams that do not work closely together. Duplication and fragmentation raise costs of development and installation, and interoperability becomes very difficult.

</template>
<template #vi>

Khi nhiều loại ứng dụng khác nhau phải tương tác với nhau — tất cả dựa trên cùng các trừu tượng nhưng được thiết kế độc lập — các phép dịch giữa nhiều BOUNDED CONTEXT sẽ hạn chế việc tích hợp. Một SHARED KERNEL không khả thi với các nhóm không làm việc chặt chẽ với nhau. Sự trùng lặp và phân mảnh làm tăng chi phí phát triển và cài đặt, và khả năng tương tác trở nên rất khó khăn.

</template>
</Parallel>

<Parallel>
<template #en>

Some successful projects break down their design into components, each with responsibility for certain categories of functions. Usually all the components plug into a central hub, which supports any protocols they need and knows how to talk to the interfaces they provide. Other patterns of connecting components are also possible. The design of these interfaces and the hub that connects them must be coordinated, while more independence is possible designing the interiors.

</template>
<template #vi>

Một số dự án thành công phân rã thiết kế thành các component, mỗi component chịu trách nhiệm cho một số loại chức năng nhất định. Thông thường tất cả các component cắm vào một hub trung tâm, hỗ trợ bất kỳ giao thức nào chúng cần và biết cách giao tiếp với các interface mà chúng cung cấp. Các mẫu kết nối component khác cũng có thể. Thiết kế của các interface này và hub kết nối chúng phải được phối hợp, trong khi thiết kế các phần bên trong của mỗi component được độc lập hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Several widely used technical frameworks support this pattern, but that is a secondary issue. A technical framework is needed only if it solves some essential technical problem such as distribution, or sharing a component among different applications. The basic pattern is a conceptual organization of responsibilities. It can easily be applied within a single Java program.

</template>
<template #vi>

Một số framework kỹ thuật được sử dụng rộng rãi hỗ trợ mẫu này, nhưng đó là vấn đề thứ yếu. Một framework kỹ thuật chỉ cần thiết nếu nó giải quyết một vấn đề kỹ thuật thiết yếu như phân phối, hay chia sẻ một component giữa các ứng dụng khác nhau. Mẫu cơ bản là một tổ chức khái niệm về các trách nhiệm. Nó có thể dễ dàng được áp dụng trong một chương trình Java đơn lẻ.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Do đó:

</template>
</Parallel>

<Parallel>
<template #en>

Distill an ABSTRACT CORE of interfaces and interactions and create a framework that allows diverse implementations of those interfaces to be freely substituted. Likewise, allow any application to use those components, so long as it operates strictly through the interfaces of the ABSTRACT CORE.

</template>
<template #vi>

Chưng cất một LÕI TRỪU TƯỢNG gồm các interface và tương tác, và tạo một framework cho phép các triển khai đa dạng của các interface đó được hoán đổi tự do. Tương tự, cho phép bất kỳ ứng dụng nào sử dụng các component đó, miễn là nó hoạt động hoàn toàn qua các interface của LÕI TRỪU TƯỢNG.

</template>
</Parallel>

<Parallel>
<template #en>

High-level abstractions are identified and shared across the breadth of the system; specialization occurs in MODULES. The central hub of the application is an ABSTRACT CORE within a SHARED KERNEL. But multiple BOUNDED CONTEXTS can lie behind the encapsulated component interfaces, so that this structure can be especially convenient when many components are coming from many different sources, or when components are encapsulating preexisting software for integration.

</template>
<template #vi>

Các trừu tượng cấp cao được xác định và chia sẻ trên toàn bề rộng của hệ thống; chuyên biệt hóa xảy ra trong các MODULE. Hub trung tâm của ứng dụng là một LÕI TRỪU TƯỢNG trong một SHARED KERNEL. Nhưng nhiều BOUNDED CONTEXT có thể nằm phía sau các interface component được đóng gói, vì vậy cấu trúc này có thể đặc biệt thuận tiện khi nhiều component đến từ nhiều nguồn khác nhau, hoặc khi các component đang đóng gói phần mềm có sẵn để tích hợp.

</template>
</Parallel>

<Parallel>
<template #en>

This is not to say that components must have divergent models. Multiple components can be developed within a single CONTEXT if the teams CONTINUOUSLY INTEGRATE, or they can define another SHARED KERNEL held in common by a closely related set of components. All these strategies can coexist easily within a large-scale structure of PLUGGABLE COMPONENTS. Another option, in some cases, is to use a PUBLISHED LANGUAGE for the plug-in interface of the hub.

</template>
<template #vi>

Điều này không có nghĩa là các component phải có các model phân kỳ. Nhiều component có thể được phát triển trong một CONTEXT duy nhất nếu các nhóm TÍCH HỢP LIÊN TỤC, hoặc chúng có thể định nghĩa một SHARED KERNEL khác được nắm giữ chung bởi một tập các component liên quan chặt chẽ. Tất cả những chiến lược này có thể cùng tồn tại dễ dàng trong một cấu trúc quy mô lớn gồm các THÀNH PHẦN CẮM ĐƯỢC. Một tùy chọn khác, trong một số trường hợp, là sử dụng NGÔN NGỮ ĐƯỢC CÔNG BỐ cho interface cắm vào của hub.

</template>
</Parallel>

<Parallel>
<template #en>

There are a few downsides to a PLUGGABLE COMPONENT FRAMEWORK. One is that this is a very difficult pattern to apply. It requires precision in the design of the interfaces and a deep enough model to capture the necessary behavior in the ABSTRACT CORE. Another major downside is that applications have limited options. If an application needs a very different approach to the CORE DOMAIN, the structure will get in the way. Developers can specialize the model, but they can't change the ABSTRACT CORE without changing the protocol of all the diverse components. As a result, the process of continuous refinement of the CORE, refactoring toward deeper insight, is more or less frozen in its tracks.

</template>
<template #vi>

Có một vài mặt trái của KHUNG THÀNH PHẦN CẮM ĐƯỢC. Một là mẫu này rất khó áp dụng. Nó đòi hỏi sự chính xác trong thiết kế các interface và một model đủ sâu sắc để nắm bắt hành vi cần thiết trong LÕI TRỪU TƯỢNG. Một mặt trái lớn khác là các ứng dụng có các tùy chọn hạn chế. Nếu một ứng dụng cần một cách tiếp cận rất khác với CORE DOMAIN, cấu trúc sẽ cản trở. Các lập trình viên có thể chuyên biệt hóa model, nhưng họ không thể thay đổi LÕI TRỪU TƯỢNG mà không thay đổi giao thức của tất cả các component đa dạng. Kết quả là, quá trình tinh chỉnh liên tục của LÕI, tái cấu trúc hướng đến hiểu biết sâu hơn, hầu như bị đóng băng.

</template>
</Parallel>

<Parallel>
<template #en>

Fayad and Johnson (2000) give a good look at ambitious attempts at PLUGGABLE COMPONENT FRAMEWORKS in several domains, including a discussion of SEMATECH CIM. The success of such frameworks is a mixed story. Probably the biggest obstacle is the maturity of understanding needed to design a useful framework. A PLUGGABLE COMPONENT FRAMEWORK should not be the first largescale structure applied on a project, nor the second. The most successful examples have followed after the full development of multiple specialized applications.

</template>
<template #vi>

Fayad và Johnson (2000) cung cấp cái nhìn tốt về các nỗ lực đầy tham vọng với CÁC KHUNG THÀNH PHẦN CẮM ĐƯỢC trong nhiều miền, bao gồm cả thảo luận về CIM của SEMATECH. Sự thành công của các framework như vậy là câu chuyện lẫn lộn. Rào cản lớn nhất có lẽ là độ chín muồi của hiểu biết cần thiết để thiết kế một framework hữu ích. KHUNG THÀNH PHẦN CẮM ĐƯỢC không nên là cấu trúc quy mô lớn đầu tiên hay thứ hai được áp dụng trong một dự án. Các ví dụ thành công nhất đã theo sau sự phát triển đầy đủ của nhiều ứng dụng chuyên biệt.

</template>
</Parallel>

<BiHeading anchor="pluggable-component-framework-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="pluggable-component-framework-s2" en="The SEMATECH CIM Framework" vi="CIM Framework của SEMATECH" />

<Parallel>
<template #en>

In a factory producing computer chips, groups (called lots) of silicon wafers are moved from one machine to another through hundreds of steps of processing until the microscopic circuitry being printed and etched into them is complete. The factory needs software that can track each individual lot, recording the exact processing that has been done to it, and then direct either factory workers or automated equipment to take it to the next appropriate machine and apply the next appropriate process. Such software is called a manufacturing execution system (MES).

</template>
<template #vi>

Trong một nhà máy sản xuất chip máy tính, các nhóm (gọi là lot) các tấm silicon wafer được chuyển từ máy này sang máy khác qua hàng trăm bước xử lý cho đến khi mạch vi điện tử được in và khắc vào chúng hoàn chỉnh. Nhà máy cần phần mềm có thể theo dõi từng lot riêng lẻ, ghi lại quá trình xử lý chính xác đã được thực hiện, sau đó hướng dẫn nhân viên nhà máy hoặc thiết bị tự động đưa nó đến máy tiếp theo thích hợp và áp dụng quy trình tiếp theo thích hợp. Phần mềm như vậy được gọi là hệ thống thực thi sản xuất (MES).

</template>
</Parallel>

<Parallel>
<template #en>

Hundreds of different machines from dozens of vendors are used, with carefully tailored recipes at each step of the way. Developing MES software that could deal with such a complex mix was daunting and prohibitively expensive. In response, an industry consortium, SEMATECH, developed the CIM Framework.

</template>
<template #vi>

Hàng trăm máy khác nhau từ hàng chục nhà cung cấp được sử dụng, với các công thức được điều chỉnh cẩn thận ở mỗi bước. Phát triển phần mềm MES có thể xử lý được sự kết hợp phức tạp như vậy là điều đáng lo ngại và tốn kém đến mức ngăn cản. Để đáp lại, một hiệp hội ngành, SEMATECH, đã phát triển CIM Framework.

</template>
</Parallel>

<Parallel>
<template #en>

The CIM Framework is big and complicated and has many aspects, but two are relevant here. First, the framework defines abstract interfaces for the basic concepts of the semiconductor MES domain-in other words, the CORE DOMAIN in the form of an ABSTRACT CORE. These interface definitions include both behavior and semantics.

</template>
<template #vi>

CIM Framework lớn và phức tạp và có nhiều khía cạnh, nhưng hai khía cạnh liên quan ở đây. Thứ nhất, framework định nghĩa các interface trừu tượng cho các khái niệm cơ bản của miền MES bán dẫn — nói cách khác, CORE DOMAIN dưới dạng LÕI TRỪU TƯỢNG. Các định nghĩa interface này bao gồm cả hành vi lẫn ngữ nghĩa.

</template>
</Parallel>

<figure id="fig-16-24" data-figs="16.24">
  <img src="/figs/ch16/fig-16-24.png" alt="Fig. 16.24" />
  <figcaption><strong>Fig. 16.24</strong> A highly simplified subset of the CIM interfaces, with sample implementations<br><strong>Hình 16.24</strong> Một tập con đơn giản hóa cao của các interface CIM, với các triển khai mẫu</figcaption>
</figure>

<Parallel>
<template #en>

If a vendor produces a new machine, they have to develop a specialized implementation of the Process Machine interface. If they adhere to that interface, their machine-control component should plug into any application based on the CIM Framework.

</template>
<template #vi>

Nếu một nhà cung cấp sản xuất một máy mới, họ phải phát triển một triển khai chuyên biệt của interface Process Machine. Nếu họ tuân thủ interface đó, component điều khiển máy của họ sẽ cắm vào bất kỳ ứng dụng nào dựa trên CIM Framework.

</template>
</Parallel>

<Parallel>
<template #en>

Having defined these interfaces, SEMATECH defined the rules by which they could interact in an application. Any application based on the CIM Framework would have to implement a protocol that hosted objects implementing some subset of those interfaces. If this protocol were implemented, and the application strictly observed the abstract interfaces, then the application could count on the promised services of those interfaces, regardless of implementation. The combination of those interfaces and the protocol for using them constitutes a tightly restrictive large-scale structure.

</template>
<template #vi>

Sau khi định nghĩa các interface này, SEMATECH định nghĩa các quy tắc theo đó chúng có thể tương tác trong một ứng dụng. Bất kỳ ứng dụng nào dựa trên CIM Framework đều phải triển khai một giao thức hosting các object triển khai một tập con nào đó của các interface đó. Nếu giao thức này được triển khai, và ứng dụng tuân thủ nghiêm ngặt các interface trừu tượng, thì ứng dụng có thể tin tưởng vào các dịch vụ đã hứa của các interface đó, bất kể triển khai cụ thể. Sự kết hợp của các interface đó và giao thức để sử dụng chúng tạo thành một cấu trúc quy mô lớn rất ràng buộc.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="16.25">Figure 16.25</FigRef> The user places a lot in the next machine and logs the move into the computer.

</template>
<template #vi>

Hình 16.25 — Người dùng đặt một lot vào máy tiếp theo và ghi lại việc di chuyển vào máy tính.

</template>
</Parallel>

<figure id="fig-16-25" data-figs="16.25">
  <img src="/figs/ch16/fig-16-25.png" alt="Fig. 16.25" />
  <figcaption><strong>Fig. 16.25</strong> The user places a lot in the next machine and logs the move into the computer.<br><strong>Hình 16.25</strong> Người dùng đặt một lot vào máy tiếp theo và ghi lại việc di chuyển vào máy tính.</figcaption>
</figure>

<Parallel>
<template #en>

The framework has very specific infrastructure requirements. It is tightly coupled to CORBA to provide persistence, transactions, events, and other technical services. But the interesting thing about it is the definition of a PLUGGABLE COMPONENT FRAMEWORK, which allows people to develop software independently and smoothly integrate them into immense systems. No one knows all the details of such a system, but everyone understands an overview.

</template>
<template #vi>

Framework có các yêu cầu hạ tầng rất cụ thể. Nó được ghép chặt với CORBA để cung cấp tính lưu trữ, giao dịch, sự kiện và các dịch vụ kỹ thuật khác. Nhưng điều thú vị về nó là định nghĩa một KHUNG THÀNH PHẦN CẮM ĐƯỢC, cho phép mọi người phát triển phần mềm độc lập và tích hợp mượt mà vào các hệ thống khổng lồ. Không ai biết mọi chi tiết của hệ thống như vậy, nhưng tất cả mọi người đều hiểu một cái nhìn tổng quan.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

**How can thousands of people work independently to create a quilt of more than 40,000 panels?**

</template>
<template #vi>

**Làm thế nào hàng nghìn người có thể làm việc độc lập để tạo ra một tấm chăn hơn 40.000 tấm vải?**

</template>
</Parallel>

<Parallel>
<template #en>

A few simple rules provide a large-scale structure for the AIDS Memorial Quilt, leaving the details to individual contributors. Notice how the rules focus on the overall mission (memorializing people who have died of AIDS), the features of a component that make integration practical, and the ability to handle the quilt in larger sections (such as folding it).

</template>
<template #vi>

Một vài quy tắc đơn giản cung cấp một cấu trúc quy mô lớn cho Tấm Chăn Tưởng Niệm AIDS, để lại các chi tiết cho các cá nhân đóng góp. Hãy chú ý cách các quy tắc tập trung vào sứ mệnh tổng thể (tưởng niệm những người đã mất vì AIDS), các đặc tính của một component làm cho việc tích hợp trở nên thực tế, và khả năng xử lý tấm chăn theo các phần lớn hơn (như gấp lại).

</template>
</Parallel>

<BiHeading anchor="pluggable-component-framework-s3" en="Here's How to Create a Panel for the Quilt" vi="Cách tạo một tấm vải cho Tấm Chăn" />

<Parallel>
<template #en>

[From the AIDS Memorial Quilt Project Web site, http://www.aidsquilt.org]

</template>
<template #vi>

[Từ trang web Dự án Tấm Chăn Tưởng Niệm AIDS, http://www.aidsquilt.org]

</template>
</Parallel>

<BiHeading anchor="pluggable-component-framework-s4" en="Design the panel" vi="Thiết kế tấm vải" />

<Parallel>
<template #en>

Include the name of the person you are remembering. Feel free to include additional information such as the dates of birth and death, and a hometown . . . . [P]lease limit each panel to one individual . . . .

</template>
<template #vi>

Hãy ghi tên người bạn đang tưởng nhớ. Hãy thoải mái thêm thông tin bổ sung như ngày sinh và ngày mất, và quê quán... Vui lòng giới hạn mỗi tấm vải cho một người...

</template>
</Parallel>

<BiHeading anchor="pluggable-component-framework-s5" en="Choose your materials" vi="Chọn vật liệu" />

<Parallel>
<template #en>

Remember that the Quilt is folded and unfolded many times, so durability is crucial. Since glue deteriorates with time, it is best to sew things to the panel. A medium-weight, non-stretch fabric such as a cotton duck or poplin works best.

</template>
<template #vi>

Hãy nhớ rằng Tấm Chăn được gấp và mở ra nhiều lần, vì vậy độ bền rất quan trọng. Vì keo dán sẽ hỏng theo thời gian, tốt nhất nên khâu mọi thứ vào tấm vải. Một loại vải có trọng lượng trung bình, không co giãn như cotton duck hoặc poplin là phù hợp nhất.

</template>
</Parallel>

<Parallel>
<template #en>

Your design can be vertical or horizontal, but the finished, hemmed panel must be 3 feet by 6 feet (90 cm × 180 cm)-no more and no less! When you cut the fabric, leave an extra 2-3 inches on each side for a hem. If you can't hem it yourself, we'll do it for you. Batting for the panels is not necessary, but backing is recommended. Backing helps to keep panels clean when they are laid out on the ground. It also helps retain the shape of the fabric.

</template>
<template #vi>

Thiết kế của bạn có thể dọc hoặc ngang, nhưng tấm vải đã hoàn thiện và viền phải là 3 feet x 6 feet (90 cm × 180 cm) — không hơn không kém! Khi cắt vải, hãy để thêm 2-3 inch ở mỗi cạnh để viền. Nếu bạn không thể tự viền, chúng tôi sẽ làm giúp bạn. Đệm cho các tấm vải không cần thiết, nhưng nên có lớp lót. Lớp lót giúp giữ cho các tấm vải sạch khi trải ra mặt đất. Nó cũng giúp giữ hình dạng của vải.

</template>
</Parallel>

<BiHeading anchor="pluggable-component-framework-s6" en="Create the panel" vi="Tạo tấm vải" />

<Parallel>
<template #en>

In constructing your panel you might want to use some of the following techniques:

</template>
<template #vi>

Khi tạo tấm vải, bạn có thể muốn sử dụng một số kỹ thuật sau:

</template>
</Parallel>

<Parallel>
<template #en>

- Appliqué: Sew fabric, letters and small mementos onto the background fabric. Do not rely on glue-it won't last.
- Paint: Brush on textile paint or color-fast dye, or use an indelible ink pen. Please don't use "puffy" paint; it's too sticky.
- Stencil: Trace your design onto the fabric with a pencil, lift the stencil, then use a brush to apply textile paint or indelible markers.
- Collage: Make sure that whatever materials you add to the panel won't tear the fabric (avoid glass and sequins for this reason), and be sure to avoid very bulky objects.
- Photos: The best way to include photos or letters is to photocopy them onto iron-on transfers, iron them onto 100% cotton fabric and sew that fabric to the panel. You may also put the photo in clear plastic vinyl and sew it to the panel (off-center so it avoids the fold).

</template>
<template #vi>

- Đính: Khâu vải, chữ và các kỷ vật nhỏ lên nền vải. Đừng dựa vào keo — nó sẽ không bền.
- Sơn: Chải sơn dệt hoặc thuốc nhuộm bền màu, hoặc dùng bút mực không phai. Vui lòng đừng dùng sơn "phồng"; nó quá dính.
- Stencil: Phác thảo thiết kế lên vải bằng bút chì, nhấc stencil lên, rồi dùng cọ để sơn dệt hoặc bút đánh dấu không phai.
- Collage: Đảm bảo rằng bất kỳ vật liệu nào bạn thêm vào tấm vải sẽ không làm rách vải (tránh kính và kim sa vì lý do này), và đảm bảo tránh các vật thể rất cồng kềnh.
- Ảnh: Cách tốt nhất để đưa ảnh hoặc thư vào là photocopy chúng lên miếng dán ủi, ủi lên vải cotton 100% và khâu vải đó vào tấm. Bạn cũng có thể đặt ảnh trong túi nhựa vinyl trong và khâu vào tấm (lệch tâm để tránh nếp gấp).

</template>
</Parallel>

