---
title: "KNOWLEDGE LEVEL"
description: "Knowledge Level — cấp tri thức"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các lớp trách nhiệm</span><span class=\"nav-en\">RESPONSIBILITY LAYERS</span></span>"
  link: "/ch16/responsibility-layers"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Khung thành phần cắm được</span><span class=\"nav-en\">PLUGGABLE COMPONENT FRAMEWORK</span></span>"
  link: "/ch16/pluggable-component-framework"
---

<BiHeading anchor="knowledge-level" en="KNOWLEDGE LEVEL" vi="Knowledge Level — cấp tri thức" />

<Parallel>
<template #en>

[A KNOWLEDGE LEVEL is] a group of objects that describes how another group of objects should behave. [Martin Fowler, "Accountability," http://www.martinfowler.com]

</template>
<template #vi>

[KNOWLEDGE LEVEL là] một nhóm object mô tả cách một nhóm object khác nên hành xử. [Martin Fowler, "Accountability," http://www.martinfowler.com]

</template>
</Parallel>

<figure id="fig-16-15" data-figs="16.15">
  <img src="/figs/ch16/fig-16-15.png" alt="Fig. 16.15" />
  <figcaption><strong>Fig. 16.15</strong> The old model, overconstrained for new requirements<br><strong>Hình 16.15</strong> Model cũ, bị ràng buộc quá mức cho các yêu cầu mới</figcaption>
</figure>

<Parallel>
<template #en>

KNOWLEDGE LEVEL untangles things when we need to let some part of the model itself be plastic in the user's hands yet constrained by a broader set of rules. It addresses requirements for software with configurable behavior, in which the roles and relationships among ENTITIES must be changed at installation or even at runtime.

</template>
<template #vi>

KNOWLEDGE LEVEL gỡ rối mọi thứ khi chúng ta cần để một phần của model tự nó có thể linh hoạt trong tay người dùng nhưng vẫn bị ràng buộc bởi một tập quy tắc rộng hơn. Nó giải quyết các yêu cầu cho phần mềm có hành vi có thể cấu hình, trong đó các vai trò và quan hệ giữa các ENTITY phải được thay đổi khi cài đặt hoặc thậm chí trong thời gian chạy.

</template>
</Parallel>

<Parallel>
<template #en>

In Analysis Patterns (Fowler 1996, pp. 24-27), the pattern emerges from a discussion of modeling accountability within organizations, and it is later applied to posting rules in accounting. Although the pattern appears in several chapters, it doesn't have a chapter of its own because it is different from most patterns in the book. Rather than modeling a domain, as the other analysis patterns do, KNOWLEDGE LEVEL structures a model.

</template>
<template #vi>

Trong Analysis Patterns (Fowler 1996, tr. 24-27), mẫu này xuất hiện từ cuộc thảo luận về việc modeling trách nhiệm giải trình trong các tổ chức, và sau đó được áp dụng cho các quy tắc đăng bút trong kế toán. Mặc dù mẫu xuất hiện trong nhiều chương, nó không có chương riêng vì nó khác với hầu hết các mẫu trong cuốn sách. Thay vì modeling một miền bài toán như các analysis pattern khác làm, KNOWLEDGE LEVEL cấu trúc hóa một model.

</template>
</Parallel>

<Parallel>
<template #en>

To see the problem concretely, consider models of "accountability." Organizations are made up of people and smaller organizations, and define the roles they play and the relationships between them. The rules governing those roles and relationships vary greatly for different organizations. At one company, a "department" might be headed by a "Director" who reports to a "Vice President." In another company, a "module" is headed by a "Manager" who reports to a "Senior Manager." Then there are "matrix" organizations, in which each person reports to different managers for different purposes.

</template>
<template #vi>

Để thấy vấn đề một cách cụ thể, hãy xem xét các model về "trách nhiệm giải trình". Các tổ chức được tạo thành từ con người và các tổ chức nhỏ hơn, và xác định các vai trò họ đóng và các quan hệ giữa họ. Các quy tắc chi phối những vai trò và quan hệ đó khác nhau rất nhiều giữa các tổ chức. Ở một công ty, một "phòng ban" có thể do một "Giám đốc" đứng đầu và báo cáo lên một "Phó Chủ tịch". Ở một công ty khác, một "module" do một "Quản lý" đứng đầu và báo cáo lên một "Quản lý Cấp cao". Sau đó còn có các tổ chức "ma trận", trong đó mỗi người báo cáo cho các quản lý khác nhau cho các mục đích khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

A typical application would make some assumptions. When those didn't fit, users would start to use data-entry fields in a different way than they were intended. Any behavior the application had would misfire, as the semantics were changed by the users. Users would develop workarounds for the behavior, or would get the higher level features of the application shut off. They would be forced to learn complicated mappings between what they did in their jobs and the way the software works. They would never be served well.

</template>
<template #vi>

Một ứng dụng điển hình sẽ đưa ra một số giả định. Khi những giả định đó không phù hợp, người dùng sẽ bắt đầu sử dụng các trường nhập dữ liệu theo cách khác với dự định. Bất kỳ hành vi nào của ứng dụng cũng sẽ bị sai, vì ngữ nghĩa đã bị người dùng thay đổi. Người dùng sẽ phát triển các cách vòng tránh hành vi, hoặc sẽ tắt các tính năng cấp cao hơn của ứng dụng. Họ bị buộc phải học các ánh xạ phức tạp giữa những gì họ làm trong công việc và cách phần mềm hoạt động. Họ sẽ không bao giờ được phục vụ tốt.

</template>
</Parallel>

<Parallel>
<template #en>

When the system had to be changed or replaced, developers would discover (sooner or later) that the meanings of the features were not what they seemed. They might mean very different things in different user communities or in different situations. Changing anything without breaking these overlaid usages would be daunting. Data migration to a more tailored system would require understanding and coding for all those quirks.

</template>
<template #vi>

Khi hệ thống phải được thay đổi hoặc thay thế, các lập trình viên sẽ phát hiện ra (sớm hay muộn) rằng ý nghĩa của các tính năng không phải như chúng có vẻ. Chúng có thể có ý nghĩa rất khác nhau trong các cộng đồng người dùng khác nhau hoặc trong các tình huống khác nhau. Thay đổi bất cứ điều gì mà không phá vỡ các cách sử dụng chồng chất này sẽ rất đáng sợ. Di chuyển dữ liệu sang một hệ thống phù hợp hơn sẽ yêu cầu hiểu và code cho tất cả những điểm kỳ quặc đó.

</template>
</Parallel>

<BiHeading anchor="knowledge-level-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="knowledge-level-s2" en="Employee Payroll and Pension, Part 1" vi="Bảng lương và Lương hưu Nhân viên, Phần 1" />

<Parallel>
<template #en>

The HR department of a medium-sized company has a simple program for calculating payroll and pension contributions.

</template>
<template #vi>

Phòng Nhân sự của một công ty quy mô vừa có một chương trình đơn giản để tính bảng lương và đóng góp lương hưu.

</template>
</Parallel>

<figure id="fig-16-16" data-figs="16.16">
  <img src="/figs/ch16/fig-16-16.png" alt="Fig. 16.16" />
  <figcaption><strong>Fig. 16.16</strong> Some employees represented using the old model<br><strong>Hình 16.16</strong> Một số nhân viên được biểu diễn bằng model cũ</figcaption>
</figure>

<img class="fig-inline" src="/figs/ch16/misc-092.png" alt="illustration" />

<Parallel>
<template #en>

But now, the management has decided that the office administrators should go into the "defined benefit" retirement plan. The trouble is that office administrators are paid hourly, and this model does not allow mixing. The model will have to change.

</template>
<template #vi>

Nhưng giờ đây, ban quản lý đã quyết định rằng các nhân viên hành chính văn phòng nên vào kế hoạch hưu trí "quyền lợi xác định". Vấn đề là các nhân viên hành chính văn phòng được trả theo giờ, và model này không cho phép kết hợp. Model sẽ phải thay đổi.

</template>
</Parallel>

<Parallel>
<template #en>

The next model proposal is quite simple: just remove the constraints.

</template>
<template #vi>

Đề xuất model tiếp theo khá đơn giản: chỉ cần bỏ các ràng buộc.

</template>
</Parallel>

<figure id="fig-16-19" data-figs="16.19">
  <img src="/figs/ch16/fig-16-19.png" alt="Fig. 16.19" />
  <figcaption><strong>Fig. 16.19</strong> The Type object allows requirements to be met.<br><strong>Hình 16.19</strong> Object Type cho phép đáp ứng các yêu cầu.</figcaption>
</figure>

<Parallel>
<template #en>

This model allows each employee to be associated with either kind of retirement plan, so each office administrator can be switched. This model is rejected by management because it does not reflect company policy. Some administrators could be switched and others not. Or the janitor could be switched. Management wants a model that enforces the policy:

</template>
<template #vi>

Model này cho phép mỗi nhân viên được liên kết với một trong hai loại kế hoạch hưu trí, vì vậy mỗi nhân viên hành chính văn phòng có thể được chuyển đổi. Model này bị ban quản lý từ chối vì nó không phản ánh chính sách của công ty. Một số nhân viên hành chính có thể được chuyển đổi còn những người khác thì không. Hoặc nhân viên lao công cũng có thể được chuyển đổi. Ban quản lý muốn một model thực thi chính sách:

Nhân viên hành chính văn phòng là nhân viên theo giờ với kế hoạch hưu trí quyền lợi xác định.

</template>
</Parallel>

<Parallel>
<template #en>

Office administrators are hourly employees with defined-benefit retirement plans.

</template>
<template #vi>

Chính sách này gợi ý rằng trường "chức danh công việc" hiện đang đại diện cho một khái niệm miền quan trọng. Các lập trình viên có thể tái cấu trúc để làm cho khái niệm đó trở nên tường minh như một "Loại Nhân viên".

</template>
</Parallel>

<Parallel>
<template #en>

This policy suggests that the "job title" field now represents an important domain concept. Developers could refactor to make that concept explicit as an "Employee Type."

</template>
<template #vi>

Các yêu cầu có thể được nêu trong NGÔN NGỮ CHUNG như sau:

</template>
</Parallel>

<figure id="fig-16-20" data-figs="16.20">
  <img src="/figs/ch16/fig-16-20.png" alt="Fig. 16.20" />
  <figcaption><strong>Fig. 16.20</strong> Each Employee Type is assigned a Retirement Plan.<br><strong>Hình 16.20</strong> Mỗi Loại Nhân viên được gán một Kế hoạch Hưu trí.</figcaption>
</figure>

<img class="fig-inline" src="/figs/ch16/misc-093.png" alt="illustration" />

<Parallel>
<template #en>

The requirements can be stated in the UBIQUITOUS LANGUAGE as follows:

</template>
<template #vi>

Một Loại Nhân viên được gán cho một Kế hoạch Hưu trí hoặc một Bảng lương.

</template>
</Parallel>

<Parallel>
<template #en>

An Employee Type is assigned to either Retirement Plan or either payroll.

</template>
<template #vi>

Các Nhân viên bị ràng buộc bởi Loại Nhân viên.

</template>
</Parallel>

<Parallel>
<template #en>

Employees are constrained by the Employee Type.

</template>
<template #vi>

Quyền truy cập để chỉnh sửa object Loại Nhân viên sẽ bị hạn chế ở "siêu người dùng", người sẽ thực hiện thay đổi chỉ khi chính sách của công ty thay đổi. Một người dùng thông thường trong phòng nhân sự có thể thay đổi Nhân viên hoặc trỏ họ đến một Loại Nhân viên khác.

</template>
</Parallel>

<Parallel>
<template #en>

Access to edit the Employee Type object will be restricted to a "superuser," who will make changes only when company policy changes. An ordinary user in the personnel department can change Employees or point them at a different Employee Type.

</template>
<template #vi>

Model này đáp ứng các yêu cầu. Các lập trình viên cảm thấy có một hoặc hai khái niệm ngầm ẩn, nhưng đó chỉ là cảm giác khó chịu vào lúc này. Họ không có ý tưởng cụ thể nào để theo đuổi, vì vậy họ tạm dừng ở đó.

</template>
</Parallel>

<Parallel>
<template #en>

This model satisfies the requirements. The developers sense an implicit concept or two, but it is just a nagging feeling at the moment. They don't have any solid ideas to pursue, so they call it a day.

</template>
<template #vi>

Một model tĩnh có thể gây ra vấn đề. Nhưng các vấn đề cũng có thể tệ không kém với một hệ thống hoàn toàn linh hoạt cho phép bất kỳ mối quan hệ nào có thể có. Một hệ thống như vậy sẽ bất tiện khi sử dụng và không cho phép các quy tắc của tổ chức được thực thi.

</template>
</Parallel>

<Parallel>
<template #en>

A static model can cause problems. But problems can be just as bad with a fully flexible system that allows any possible relationship to be presented. Such a system would be inconvenient to use and wouldn't allow the organization's own rules to be enforced.

</template>
<template #vi>

Việc tùy chỉnh phần mềm hoàn toàn cho từng tổ chức là không thực tế vì ngay cả khi mỗi tổ chức có thể chi trả cho phần mềm tùy chỉnh, cơ cấu tổ chức có thể thay đổi thường xuyên.

</template>
</Parallel>

<Parallel>
<template #en>

Fully customizing software for each organization is not practical because, even if each organization could pay for custom software, the organizational structure will likely change frequently.

</template>
<template #vi>

Vì vậy, phần mềm như vậy phải cung cấp các tùy chọn để cho phép người dùng cấu hình nó để phản ánh cơ cấu hiện tại của tổ chức. Vấn đề là việc thêm các tùy chọn như vậy vào các object model khiến chúng cồng kềnh. Càng thêm nhiều tính linh hoạt, mọi thứ càng trở nên phức tạp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

So such software must provide options to allow the user to configure it to reflect the current structure of the organization. The trouble is that adding such options to the model objects makes them unwieldy. The more flexibility you add, the more complex it all becomes.

</template>
<template #vi>

Trong một ứng dụng trong đó các vai trò và quan hệ giữa các ENTITY thay đổi trong các tình huống khác nhau, độ phức tạp có thể bùng nổ. Cả model hoàn toàn tổng quát lẫn model tùy chỉnh cao đều không phục vụ nhu cầu người dùng. Các object kết thúc với các tham chiếu đến các type khác để bao gồm nhiều trường hợp, hoặc với các thuộc tính được sử dụng theo cách khác nhau trong các tình huống khác nhau. Các class có cùng dữ liệu và hành vi có thể nhân lên chỉ để thích nghi với các quy tắc lắp ráp khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

In an application in which the roles and relationships between ENTITIES vary in different situations, complexity can explode. Neither fully general models nor highly customized ones serve the users' needs. Objects end up with references to other types to cover a variety of cases, or with attributes that are used in different ways in different situations. Classes that have the same data and behavior may multiply just to accommodate different assembly rules.

</template>
<template #vi>

Ẩn trong model của chúng ta là một model khác về model của chúng ta. Một KNOWLEDGE LEVEL tách phần tự định nghĩa đó của model và làm cho các ràng buộc của nó trở nên tường minh.

</template>
</Parallel>

<Parallel>
<template #en>

Nestled into our model is another model that is about our model. A KNOWLEDGE LEVEL separates that self-defining aspect of the model and makes its constraints explicit.

</template>
<template #vi>

KNOWLEDGE LEVEL là một ứng dụng vào lớp domain của mẫu REFLECTION, được sử dụng trong nhiều kiến trúc phần mềm và hạ tầng kỹ thuật, và được mô tả tốt trong Buschmann và cộng sự 1996. REFLECTION phù hợp với các nhu cầu thay đổi bằng cách làm cho phần mềm "tự nhận thức", và làm cho các khía cạnh được chọn của cấu trúc và hành vi của nó có thể truy cập để điều chỉnh và thay đổi. Điều này được thực hiện bằng cách chia phần mềm thành "cấp cơ sở", mang trách nhiệm vận hành cho ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

KNOWLEDGE LEVEL is an application to the domain layer of the REFLECTION pattern, used in many software architectures and technical infrastructures and described well in Buschmann et al. 1996. REFLECTION accommodates changing needs by making the software "self-aware," and making selected aspects of its structure and behavior accessible for adaptation and change. This is done by splitting the software into a "base level," which carries the operational responsibility Comparing the terminology of KNOWLEDGE LEVEL and REFLECTION

</template>
<template #vi>

và "cấp meta", đại diện cho kiến thức về cấu trúc và hành vi của phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

for the application, and a "meta level," which represents knowledge of the structure and behavior of the software.

</template>
<template #vi>

Đáng lưu ý, mẫu này không được gọi là "lớp" tri thức.

</template>
</Parallel>

<Parallel>
<template #en>

Significantly, the pattern is not called a knowledge "layer." As much as it resembles layering, REFLECTION involves mutual dependencies running in both directions.

</template>
<template #vi>

Đáng lưu ý, mẫu này không được gọi là "lớp" tri thức. Dù nó giống với phân lớp, REFLECTION liên quan đến các phụ thuộc lẫn nhau chạy theo cả hai hướng.

</template>
</Parallel>

<Parallel>
<template #en>

Java has some minimal built-in REFLECTION in the form of protocols for interrogating a class for its methods and so forth. Such mechanisms allow a program to ask questions about its own design. CORBA has somewhat more extensive but similar REFLECTION protocols. Some persistence technologies extend the richness of that selfdescription to support partially automated mapping between database tables and objects. There are other technical examples. This pattern can also be applied within the domain layer.

</template>
<template #vi>

Java có một số REFLECTION tối thiểu được tích hợp sẵn dưới dạng các giao thức để truy vấn một class về các phương thức của nó và tương tự. Các cơ chế như vậy cho phép một chương trình đặt câu hỏi về thiết kế của chính nó. CORBA có các giao thức REFLECTION tương tự nhưng rộng rãi hơn một chút. Một số công nghệ lưu trữ mở rộng sự phong phú của việc tự mô tả đó để hỗ trợ ánh xạ tự động một phần giữa các bảng cơ sở dữ liệu và các object. Có các ví dụ kỹ thuật khác. Mẫu này cũng có thể được áp dụng trong lớp domain.

</template>
</Parallel>

<Parallel>
<template #en>

| Fowler Terminology   | POSA Terminology 2   |
|----------------------|----------------------|
| Knowledge Level      | Meta Level           |
| Operations Level     | Base Level           |

</template>
<template #vi>

| Thuật ngữ Fowler | Thuật ngữ POSA |
|---|---|
| Knowledge Level | Meta Level |
| Operations Level | Base Level |

</template>
</Parallel>

<Parallel>
<template #en>

Just to be clear, the reflection tools of the programming language are not for use in implementing the KNOWLEDGE LEVEL of a domain model. Those meta-objects describe the structure and behavior of the language constructs themselves. Instead, the KNOWLEDGE LEVEL must be built of ordinary objects.

</template>
<template #vi>

Để rõ ràng, các công cụ reflection của ngôn ngữ lập trình không dùng để triển khai KNOWLEDGE LEVEL của domain model. Những meta-object đó mô tả cấu trúc và hành vi của chính các cấu trúc ngôn ngữ. Thay vào đó, KNOWLEDGE LEVEL phải được xây dựng từ các object thông thường.

</template>
</Parallel>

<Parallel>
<template #en>

The KNOWLEDGE LEVEL provides two useful distinctions. First, it focuses on the application domain, in contrast to familiar uses of REFLECTION. Second, it does not strive for full generality. Just as a SPECIFICATION can be more useful than a general predicate, a very specialized set of constraints on a set of objects and their relationships can be more useful than a generalized framework. The KNOWLEDGE LEVEL is simpler and can communicate the specific intent of the designer.

</template>
<template #vi>

KNOWLEDGE LEVEL cung cấp hai sự phân biệt hữu ích. Đầu tiên, nó tập trung vào miền ứng dụng, khác với các cách sử dụng quen thuộc của REFLECTION. Thứ hai, nó không hướng đến tính tổng quát hoàn toàn. Cũng như một SPECIFICATION có thể hữu ích hơn một vị từ tổng quát, một tập ràng buộc rất chuyên biệt về một tập object và quan hệ của chúng có thể hữu ích hơn một framework tổng quát hóa. KNOWLEDGE LEVEL đơn giản hơn và có thể truyền đạt rõ ràng ý định cụ thể của nhà thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

2. POSA is short for Pattern-Oriented Software Architecture, by Buschmann et al. 1996.

</template>
<template #vi>

Chú thích 2. POSA là viết tắt của Pattern-Oriented Software Architecture của Buschmann và cộng sự 1996.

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

Create a distinct set of objects that can be used to describe and constrain the structure and behavior of the basic model. Keep these concerns separate as two "levels," one very concrete, the other reflecting rules and knowledge that a user or superuser is able to customize.

</template>
<template #vi>

Tạo một tập object riêng biệt có thể được sử dụng để mô tả và ràng buộc cấu trúc và hành vi của model cơ bản. Giữ các mối quan tâm này tách biệt thành hai "cấp", một rất cụ thể, cái kia phản ánh các quy tắc và kiến thức mà người dùng hoặc siêu người dùng có thể tùy chỉnh.

</template>
</Parallel>

<Parallel>
<template #en>

Like all powerful ideas, REFLECTION and KNOWLEDGE LEVELS can be intoxicating. This pattern should be used sparingly. It can unravel complexity by freeing operations objects from the need to be jacks-of-all-trades, but the indirection it introduces does add some of that obscurity back in. If the KNOWLEDGE LEVEL becomes complex, the system's behavior becomes hard to understand for developers and users alike. The users (or superuser) who configure it will end up needing the skills of a programmer-and a meta-level programmer at that. If they make mistakes, the application will behave incorrectly.

</template>
<template #vi>

Giống như mọi ý tưởng mạnh mẽ, REFLECTION và KNOWLEDGE LEVEL có thể gây say đắm. Mẫu này nên được sử dụng một cách tiết kiệm. Nó có thể tháo gỡ độ phức tạp bằng cách giải phóng các object vận hành khỏi nhu cầu phải là những tay làm được mọi thứ, nhưng sự gián tiếp mà nó đưa ra lại thêm lại một phần sự mờ ám đó. Nếu KNOWLEDGE LEVEL trở nên phức tạp, hành vi của hệ thống trở nên khó hiểu đối với cả lập trình viên lẫn người dùng. Người dùng (hoặc siêu người dùng) cấu hình nó sẽ cần kỹ năng của một lập trình viên — và hơn thế nữa là lập trình viên cấp meta. Nếu họ mắc lỗi, ứng dụng sẽ hành xử không đúng.

</template>
</Parallel>

<Parallel>
<template #en>

Also, the basic problems of data migration don't completely disappear. When a structure in the KNOWLEDGE LEVEL is changed, existing operations-level objects have to be dealt with. It may be possible for old and new to coexist, but one way or another, careful analysis is needed.

</template>
<template #vi>

Ngoài ra, các vấn đề cơ bản về di chuyển dữ liệu không hoàn toàn biến mất. Khi một cấu trúc trong KNOWLEDGE LEVEL được thay đổi, các object cấp vận hành hiện có phải được xử lý. Cái cũ và cái mới có thể cùng tồn tại, nhưng dù bằng cách nào, cần có phân tích cẩn thận.

</template>
</Parallel>

<Parallel>
<template #en>

All of these issues put a major burden on the designer of a KNOWLEDGE LEVEL. The design has to be robust enough to handle not only the scenarios presented in development, but also any scenario for which a user could configure the software in the future. Applied judiciously, to the points where customization is crucial and would otherwise distort the design, KNOWLEDGE LEVELS can solve problems that are very hard to handle any other way.

</template>
<template #vi>

Tất cả những vấn đề này đặt một gánh nặng lớn lên vai nhà thiết kế KNOWLEDGE LEVEL. Thiết kế phải đủ mạnh mẽ để xử lý không chỉ các tình huống được trình bày trong quá trình phát triển, mà còn bất kỳ tình huống nào mà người dùng có thể cấu hình phần mềm trong tương lai. Được áp dụng đúng đắn, tại những điểm mà việc tùy chỉnh là quan trọng và nếu không sẽ làm méo thiết kế, KNOWLEDGE LEVEL có thể giải quyết những vấn đề rất khó xử lý theo cách khác.

</template>
</Parallel>

<BiHeading anchor="knowledge-level-s3" en="Example" vi="Ví dụ" />

<BiHeading anchor="knowledge-level-s4" en="Employee Payroll and Pension, Part 2: KNOWLEDGE LEVEL" vi="Bảng lương và Lương hưu Nhân viên, Phần 2: KNOWLEDGE LEVEL" />

<Parallel>
<template #en>

Our team members are back, and, refreshed from a night's sleep, one of them has started to close in on one of the awkward points. Why were certain objects being secured while others were freely edited? The cluster of restricted objects reminded him of the KNOWLEDGE LEVEL pattern, and he decided to try it as a way of viewing the model. He found that the existing model could already be viewed this way.

</template>
<template #vi>

Các thành viên nhóm của chúng ta trở lại và, sau một đêm ngủ ngon, một trong số họ bắt đầu tiếp cận được một trong những điểm khó xử. Tại sao một số object nhất định lại được bảo mật trong khi những cái khác được chỉnh sửa tự do? Cụm các object bị hạn chế gợi cho anh ta về mẫu KNOWLEDGE LEVEL, và anh ta quyết định thử nó như một cách nhìn về model. Anh ta thấy rằng model hiện có đã có thể nhìn theo cách này.

</template>
</Parallel>

<figure id="fig-16-22" data-figs="16.22">
  <img src="/figs/ch16/fig-16-22.png" alt="Fig. 16.22" />
  <figcaption><strong>Fig. 16.22</strong> Payroll is now explicit, distinct from Employee Type.<br><strong>Hình 16.22</strong> Bảng lương giờ là tường minh, tách biệt khỏi Loại Nhân viên.</figcaption>
</figure>

<Parallel>
<template #en>

The restricted edits were in the KNOWLEDGE LEVEL, while the day-to-day edits were in the operational level. A nice fit. All the objects above the line described types or longstanding policies. The Employee Type effectively imposed behavior on the Employee.

</template>
<template #vi>

Các chỉnh sửa bị hạn chế nằm ở KNOWLEDGE LEVEL, trong khi các chỉnh sửa hàng ngày nằm ở cấp vận hành. Một sự phù hợp đẹp. Tất cả các object phía trên đường đều mô tả các type hoặc các chính sách lâu dài. Loại Nhân viên đã thực sự áp đặt hành vi lên Nhân viên.

</template>
</Parallel>

<Parallel>
<template #en>

The developer was sharing his insight with his colleagues when one of the other developers had another insight. The clarity of seeing the model organized by KNOWLEDGE LEVEL had let her spot what had been bothering her the previous day. Two distinct concepts were being combined in the same object. She had heard it in the language used on the previous day but hadn't put her finger on it:

</template>
<template #vi>

Lập trình viên đang chia sẻ hiểu biết của mình với các đồng nghiệp khi một trong những lập trình viên khác có thêm một hiểu biết nữa. Sự rõ ràng khi thấy model được tổ chức bởi KNOWLEDGE LEVEL đã giúp cô ấy nhận ra điều đã làm cô ấy băn khoăn ngày hôm trước. Hai khái niệm riêng biệt đang được kết hợp trong cùng một object. Cô ấy đã nghe thấy nó trong ngôn ngữ được sử dụng ngày hôm trước nhưng chưa xác định được chính xác:

</template>
</Parallel>

<Parallel>
<template #en>

An Employee Type is assigned to either Retirement Plan or either payroll.

</template>
<template #vi>

Một Loại Nhân viên được gán cho một Kế hoạch Hưu trí hoặc một bảng lương.

</template>
</Parallel>

<Parallel>
<template #en>

But that was not really a statement in the UBIQUITOUS LANGUAGE. There was no "payroll" in the model. They had spoken in the language they wanted, rather than the one they had. The concept of payroll was implicit in the model, lumped together with Employee Type. It hadn't been so obvious before the KNOWLEDGE LEVEL was separated out, and the very elements in that key phrase all appeared in the same level together . . . except one.

</template>
<template #vi>

Nhưng đó thực sự không phải là một câu trong NGÔN NGỮ CHUNG. Không có "bảng lương" nào trong model. Họ đã nói theo ngôn ngữ họ muốn, chứ không phải ngôn ngữ họ có. Khái niệm về bảng lương đã ẩn trong model, được gộp lại với Loại Nhân viên. Nó chưa quá rõ ràng trước khi KNOWLEDGE LEVEL được tách ra, và chính các phần tử trong câu then chốt đó đều xuất hiện ở cùng cấp với nhau... ngoại trừ một cái.

</template>
</Parallel>

<Parallel>
<template #en>

Based on this insight, she refactored again to a model that does support that statement.

</template>
<template #vi>

Dựa trên hiểu biết này, cô ấy tái cấu trúc lại thành một model hỗ trợ câu đó.

</template>
</Parallel>

<Parallel>
<template #en>

The need for user control of the rules for associating objects drove the team to a model that had an implicit KNOWLEDGE LEVEL.

</template>
<template #vi>

Nhu cầu kiểm soát người dùng về các quy tắc liên kết các object đã thúc đẩy nhóm đến một model có KNOWLEDGE LEVEL ngầm ẩn.

</template>
</Parallel>

<figure id="fig-16-23" data-figs="16.23">
  <img src="/figs/ch16/fig-16-23.png" alt="Fig. 16.23" />
  <figcaption><strong>Fig. 16.23</strong> Each Employee Type now has a Retirement Plan and a Payroll.<br><strong>Hình 16.23</strong> Mỗi Loại Nhân viên giờ có một Kế hoạch Hưu trí và một Bảng lương.</figcaption>
</figure>

<Parallel>
<template #en>

KNOWLEDGE LEVEL was hinted at by the characteristic access restrictions and a "thing-thing" type relationship. Once it was in place, the clarity it afforded helped produce another insight that disentangled two important domain concepts by factoring out Payroll.

</template>
<template #vi>

KNOWLEDGE LEVEL được gợi ý bởi các hạn chế truy cập đặc trưng và một mối quan hệ "thứ - thứ" kiểu. Một khi nó được đưa vào, sự rõ ràng mà nó mang lại đã giúp tạo ra thêm một hiểu biết tách biệt hai khái niệm miền quan trọng bằng cách tách Bảng lương ra.

</template>
</Parallel>

<Parallel>
<template #en>

KNOWLEDGE LEVEL, like other large-scale structures, isn't strictly necessary. The objects will still work without it, and the insight that separated Employee Type from Payroll could still have been found and used. There may come a time when this structure doesn't seem to be pulling its weight and can be dropped. But for now, it seems to tell a useful story about the system and helps developers grapple with the model.

</template>
<template #vi>

KNOWLEDGE LEVEL, giống như các cấu trúc quy mô lớn khác, không hoàn toàn cần thiết. Các object vẫn sẽ hoạt động mà không cần nó, và hiểu biết tách biệt Loại Nhân viên khỏi Bảng lương vẫn có thể được tìm thấy và sử dụng. Có thể đến lúc cấu trúc này dường như không mang lại đủ giá trị và có thể bị bỏ đi. Nhưng hiện tại, nó dường như kể một câu chuyện hữu ích về hệ thống và giúp các lập trình viên nắm bắt model.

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

At first glance, KNOWLEDGE LEVEL looks like a special case of RESPONSIBILITY LAYERS, especially the "policy" layer, but it is not. For one thing, dependencies run in both directions between the levels, but with LAYERS, lower layers are independent of upper layers.

</template>
<template #vi>

Thoạt nhìn, KNOWLEDGE LEVEL trông giống như một trường hợp đặc biệt của CÁC LỚP TRÁCH NHIỆM, đặc biệt là lớp "chính sách", nhưng không phải vậy. Thứ nhất, các phụ thuộc chạy theo cả hai hướng giữa các cấp, nhưng với CÁC LỚP, các lớp dưới độc lập với các lớp trên.

</template>
</Parallel>

<Parallel>
<template #en>

In fact, KNOWLEDGE LEVEL can coexist with most other largescale structures, providing an additional dimension of organization.

</template>
<template #vi>

Thực ra, KNOWLEDGE LEVEL có thể cùng tồn tại với hầu hết các cấu trúc quy mô lớn khác, cung cấp thêm một chiều tổ chức.

</template>
</Parallel>

