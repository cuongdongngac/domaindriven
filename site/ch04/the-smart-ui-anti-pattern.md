---
title: "THE SMART UI 'ANTI-PATTERN'"
description: "'Anti-pattern' Smart UI"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kiến trúc phân lớp (layered architecture)</span><span class=\"nav-en\">LAYERED ARCHITECTURE</span></span>"
  link: "/ch04/layered-architecture"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các dạng cô lập khác</span><span class=\"nav-en\">Other Kinds of Isolation</span></span>"
  link: "/ch04/other-kinds-of-isolation"
---

<BiHeading anchor="the-smart-ui-anti-pattern" en="THE SMART UI &quot;ANTI-PATTERN&quot;" vi="&quot;Anti-pattern&quot; Smart UI" />

<Parallel>
<template #en>

. . . That sums up the widely accepted LAYERED ARCHITECTURE pattern for object applications. But this separation of UI, application, and domain is so often attempted and so seldom accomplished that its negation deserves a discussion in its own right.

</template>
<template #vi>

… Đó là tóm tắt của pattern KIẾN TRÚC PHÂN LỚP được chấp nhận rộng rãi cho các ứng dụng hướng đối tượng. Nhưng sự tách biệt giữa UI, ứng dụng và miền thường xuyên được cố gắng thực hiện đến vậy mà lại hiếm khi đạt được, đến mức phủ định của nó cũng xứng đáng được thảo luận riêng.

</template>
</Parallel>

<Parallel>
<template #en>

Many software projects do take and should continue to take a much less sophisticated design approach that I call the SMART UI. But SMART UI is an alternate, mutually exclusive fork in the road, incompatible with the approach of domain-driven design. If that road is taken, most of what is in this book is not applicable. My interest is in the situations where the SMART UI does not apply, which is why I call it, with tongue in cheek, an "anti-pattern." Discussing it here provides a useful contrast and will help clarify the circumstances that justify the more difficult path taken in the rest of the book.

</template>
<template #vi>

Nhiều dự án phần mềm đang áp dụng và nên tiếp tục áp dụng một cách tiếp cận thiết kế ít tinh vi hơn nhiều mà tôi gọi là SMART UI. Nhưng SMART UI là một ngã rẽ thay thế, loại trừ lẫn nhau, không tương thích với cách tiếp cận thiết kế hướng miền. Nếu đi theo con đường đó, hầu hết những gì có trong cuốn sách này đều không áp dụng được. Mối quan tâm của tôi là trong các tình huống mà SMART UI không áp dụng, đó là lý do tại sao tôi gọi nó một cách hóm hỉnh là "anti-pattern." Thảo luận về nó ở đây cung cấp sự tương phản hữu ích và sẽ giúp làm rõ những hoàn cảnh biện minh cho con đường khó hơn được thực hiện trong phần còn lại của cuốn sách.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch04/misc-011.png" alt="illustration" />

<Parallel>
<template #en>

A project needs to deliver simple functionality, dominated by data entry and display, with few business rules. Staff is not composed of advanced object modelers.

</template>
<template #vi>

Một dự án cần cung cấp chức năng đơn giản, chủ yếu là nhập liệu và hiển thị dữ liệu, với ít quy tắc nghiệp vụ. Đội ngũ không gồm những người mô hình hóa đối tượng nâng cao.

</template>
</Parallel>

<Parallel>
<template #en>

If an unsophisticated team with a simple project decides to try a MODEL-DRIVEN DESIGN with LAYERED ARCHITECTURE, it will face a difficult learning curve. Team members will have to master complex new technologies and stumble through the process of learning object modeling (which is challenging, even with the help of this book!). The overhead of managing infrastructure and layers makes very simple tasks take longer. Simple projects come with short time lines and modest expectations. Long before the team completes the assigned task, much less demonstrates the exciting possibilities of its approach, the project will have been canceled.

</template>
<template #vi>

Nếu một nhóm thiếu kinh nghiệm với một dự án đơn giản quyết định thử THIẾT KẾ HƯỚNG MÔ HÌNH với KIẾN TRÚC PHÂN LỚP, họ sẽ phải đối mặt với một đường cong học tập khó khăn. Các thành viên trong nhóm sẽ phải nắm vững các công nghệ mới phức tạp và vấp váp trong quá trình học mô hình hóa đối tượng (vốn đã thử thách, dù có sự trợ giúp của cuốn sách này!). Chi phí quản lý hạ tầng và các lớp làm cho các tác vụ rất đơn giản mất nhiều thời gian hơn. Các dự án đơn giản có timeline ngắn và kỳ vọng khiêm tốn. Trước khi nhóm hoàn thành nhiệm vụ được giao, chứ chưa nói đến việc chứng minh những khả năng thú vị của cách tiếp cận của họ, dự án đã bị hủy.

</template>
</Parallel>

<Parallel>
<template #en>

Even if the team is given more time, the team members are likely to fail to master the techniques without expert help. And in the end, if they do surmount these challenges, they will have produced a simple system. Rich capabilities were never requested.

</template>
<template #vi>

Dù nhóm có được cho thêm thời gian, các thành viên có khả năng sẽ không làm chủ được kỹ thuật nếu không có sự trợ giúp của chuyên gia. Và cuối cùng, nếu họ có vượt qua những thách thức này, họ sẽ tạo ra một hệ thống đơn giản. Các khả năng phong phú không bao giờ được yêu cầu.

</template>
</Parallel>

<Parallel>
<template #en>

A more experienced team would not face the same trade-offs. Seasoned developers could flatten the learning curve and compress the time needed to manage the layers. Domain-driven design pays off best for ambitious projects, and it does require strong skills. Not all projects are ambitious. Not all project teams can muster those skills.

</template>
<template #vi>

Một nhóm có kinh nghiệm hơn sẽ không phải đối mặt với cùng sự đánh đổi. Những nhà phát triển lão luyện có thể làm phẳng đường cong học tập và rút ngắn thời gian cần thiết để quản lý các lớp. Thiết kế hướng miền mang lại hiệu quả tốt nhất cho các dự án có tham vọng, và nó đòi hỏi kỹ năng mạnh. Không phải tất cả dự án đều có tham vọng. Không phải tất cả các nhóm dự án đều có thể tập hợp được những kỹ năng đó.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore, when circumstances warrant:

</template>
<template #vi>

Vì vậy, khi hoàn cảnh cho phép:

</template>
</Parallel>

<Parallel>
<template #en>

Put all the business logic into the user interface. Chop the application into small functions and implement them as separate user interfaces, embedding the business rules into them. Use a relational database as a shared repository of the data. Use the most automated UI building and visual programming tools available.

</template>
<template #vi>

Đưa toàn bộ logic nghiệp vụ vào giao diện người dùng. Cắt ứng dụng thành các chức năng nhỏ và cài đặt chúng như các giao diện người dùng riêng biệt, nhúng các quy tắc nghiệp vụ vào đó. Sử dụng cơ sở dữ liệu quan hệ như kho lưu trữ dữ liệu dùng chung. Dùng các công cụ xây dựng UI tự động và lập trình trực quan nhất hiện có.

</template>
</Parallel>

<Parallel>
<template #en>

Heresy! The gospel (as advocated everywhere, including elsewhere in this book) is that domain and UI should be separate. In fact, it is difficult to apply any of the methods discussed later in this book without that separation, and so this SMART UI can be considered an "anti-pattern" in the context of domain-driven design. Yet it is a legitimate pattern in some other contexts. In truth, there are advantages to the SMART UI, and there are situations where it works best-which partially accounts for why it is so common. Considering it here helps us understand why we need to separate application from domain and, importantly, when we might not want to.

</template>
<template #vi>

Dị giáo! Giáo lý (được ủng hộ ở khắp nơi, kể cả trong các phần khác của cuốn sách này) là domain và UI nên được tách biệt. Thực ra, rất khó áp dụng bất kỳ phương pháp nào được thảo luận sau này trong cuốn sách mà không có sự tách biệt đó, vì vậy SMART UI này có thể được coi là "anti-pattern" trong bối cảnh thiết kế hướng miền. Tuy nhiên, nó là một pattern hợp lệ trong một số bối cảnh khác. Thực ra, SMART UI có những ưu điểm, và có những tình huống nó hoạt động tốt nhất—điều này một phần giải thích tại sao nó lại phổ biến như vậy. Xem xét nó ở đây giúp chúng ta hiểu tại sao chúng ta cần tách ứng dụng khỏi miền và, quan trọng là, khi nào chúng ta có thể không muốn làm vậy.

</template>
</Parallel>

<BiHeading anchor="the-smart-ui-anti-pattern-s1" en="Advantages" vi="Ưu điểm" />

<Parallel>
<template #en>

- Productivity is high and immediate for simple applications.
- Less capable developers can work this way with little training.
- Even deficiencies in requirements analysis can be overcome by releasing a prototype to users and then quickly changing the product to fit their requests.
- Applications are decoupled from each other, so that delivery schedules of small modules can be planned relatively accurately. Expanding the system with additional, simple behavior can be easy.
- Relational databases work well and provide integration at the data level.
- 4GL tools work well.
- When applications are handed off, maintenance programmers will be able to quickly redo portions they can't figure out, because the effects of the changes should be localized to each particular UI.

</template>
<template #vi>

- Năng suất cao và ngay lập tức đối với các ứng dụng đơn giản.
- Các nhà phát triển ít kinh nghiệm hơn có thể làm theo cách này với ít đào tạo.
- Ngay cả những thiếu sót trong phân tích yêu cầu cũng có thể được khắc phục bằng cách phát hành prototype cho người dùng rồi nhanh chóng thay đổi sản phẩm để phù hợp với yêu cầu của họ.
- Các ứng dụng được tách rời nhau, do đó lịch giao hàng của các module nhỏ có thể được lập kế hoạch tương đối chính xác. Mở rộng hệ thống với các hành vi đơn giản bổ sung có thể dễ dàng.
- Cơ sở dữ liệu quan hệ hoạt động tốt và cung cấp tích hợp ở cấp độ dữ liệu.
- Các công cụ 4GL hoạt động tốt.
- Khi các ứng dụng được chuyển giao, lập trình viên bảo trì sẽ có thể nhanh chóng làm lại các phần họ không hiểu, vì các tác động của các thay đổi nên được cục bộ hóa cho từng UI cụ thể.

</template>
</Parallel>

<BiHeading anchor="the-smart-ui-anti-pattern-s2" en="Disadvantages" vi="Nhược điểm" />

<Parallel>
<template #en>

- Integration of applications is difficult except through the database.
- There is no reuse of behavior and no abstraction of the business problem. Business rules have to be duplicated in each operation to which they apply.
- Rapid prototyping and iteration reach a natural limit because the lack of abstraction limits refactoring options.
- Complexity buries you quickly, so the growth path is strictly toward additional simple applications. There is no graceful path to richer behavior.

</template>
<template #vi>

- Tích hợp các ứng dụng rất khó ngoại trừ thông qua cơ sở dữ liệu.
- Không có tái sử dụng hành vi và không có trừu tượng hóa vấn đề nghiệp vụ. Các quy tắc nghiệp vụ phải được nhân đôi trong mỗi thao tác áp dụng chúng.
- Tạo mẫu nhanh và lặp đi lặp lại đạt đến giới hạn tự nhiên vì thiếu trừu tượng hóa hạn chế các lựa chọn tái cấu trúc.
- Độ phức tạp chôn vùi bạn nhanh chóng, vì vậy con đường phát triển hoàn toàn hướng về các ứng dụng đơn giản bổ sung. Không có con đường uyển chuyển để có hành vi phong phú hơn.

</template>
</Parallel>

<Parallel>
<template #en>

If this pattern is applied consciously, a team can avoid taking on a great deal of overhead required by other approaches. It is a common mistake to undertake a sophisticated design approach that the team isn't committed to carrying all the way through. Another common, costly mistake is to build a complex infrastructure and use industrialstrength tools for a project that doesn't need them.

</template>
<template #vi>

Nếu pattern này được áp dụng có ý thức, một nhóm có thể tránh gánh chịu nhiều chi phí phụ được yêu cầu bởi các cách tiếp cận khác. Một lỗi phổ biến là thực hiện một cách tiếp cận thiết kế tinh vi mà nhóm không cam kết thực hiện đến cùng. Một lỗi phổ biến và tốn kém khác là xây dựng một hạ tầng phức tạp và sử dụng các công cụ có sức mạnh công nghiệp cho một dự án không cần chúng.

</template>
</Parallel>

<Parallel>
<template #en>

Most flexible languages (such as Java) are overkill for these applications and will cost dearly. A 4GL-style tool is the way to go.

</template>
<template #vi>

Hầu hết các ngôn ngữ linh hoạt (như Java) là quá mức cần thiết cho các ứng dụng này và sẽ tốn kém. Công cụ kiểu 4GL là lựa chọn đúng.

</template>
</Parallel>

<Parallel>
<template #en>

Remember, one of the consequences of this pattern is that you can't migrate to another design approach except by replacing entire applications. Just using a general-purpose language such as Java won't really put you in a position to later abandon the SMART UI, so if you've chosen that path, you should choose development tools geared to it. Don't bother hedging your bet. Just using a flexible language doesn't create a flexible system, but it may well produce an expensive one.

</template>
<template #vi>

Hãy nhớ rằng, một trong những hậu quả của pattern này là bạn không thể di chuyển sang một cách tiếp cận thiết kế khác ngoại trừ bằng cách thay thế toàn bộ ứng dụng. Chỉ sử dụng một ngôn ngữ đa năng như Java sẽ không thực sự đặt bạn vào vị trí có thể từ bỏ SMART UI sau này, vì vậy nếu bạn đã chọn con đường đó, bạn nên chọn các công cụ phát triển phù hợp với nó. Đừng bận tâm phòng bị cả hai. Chỉ dùng ngôn ngữ linh hoạt không tạo ra hệ thống linh hoạt, nhưng nó có thể tạo ra một hệ thống đắt tiền.

</template>
</Parallel>

<Parallel>
<template #en>

By the same token, a team committed to a MODEL-DRIVEN DESIGN needs to design that way from the outset. Of course, even experienced project teams with big ambitions have to start with simple functionality and work their way up through successive iterations. But those first tentative steps will be MODEL-DRIVEN with an isolated domain layer, or the project will most likely be stuck with a SMART UI.

</template>
<template #vi>

Tương tự, một nhóm cam kết với THIẾT KẾ HƯỚNG MÔ HÌNH cần thiết kế theo cách đó ngay từ đầu. Tất nhiên, ngay cả các nhóm dự án có kinh nghiệm với tham vọng lớn cũng phải bắt đầu với chức năng đơn giản và dần dần tiến lên qua các vòng lặp liên tiếp. Nhưng những bước đầu dè dặt đó sẽ là HƯỚNG MÔ HÌNH với tầng miền được cô lập, hoặc dự án rất có thể sẽ bị mắc kẹt với một SMART UI.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch04/misc-012.png" alt="illustration" />

<Parallel>
<template #en>

The SMART UI is discussed only to clarify why and when a pattern such as LAYERED ARCHITECTURE is needed in order to isolate a domain layer.

</template>
<template #vi>

SMART UI chỉ được thảo luận để làm rõ tại sao và khi nào cần một pattern như KIẾN TRÚC PHÂN LỚP để cô lập tầng miền.

</template>
</Parallel>

<Parallel>
<template #en>

There are other solutions in between SMART UI and LAYERED ARCHITECTURE. For example, Fowler (2003) describes the TRANSACTION SCRIPT, which separates UI from application but does not provide for an object model. The bottom line is this: If the architecture isolates the domain-related code in a way that allows a cohesive domain design loosely coupled to the rest of the system, then that architecture can probably support domain-driven design.

</template>
<template #vi>

Có các giải pháp khác nằm giữa SMART UI và KIẾN TRÚC PHÂN LỚP. Ví dụ, Fowler (2003) mô tả TRANSACTION SCRIPT, tách UI khỏi ứng dụng nhưng không cung cấp mô hình đối tượng. Điều cốt lõi là: Nếu kiến trúc cô lập mã liên quan đến miền theo cách cho phép thiết kế miền gắn kết và kết hợp lỏng lẻo với phần còn lại của hệ thống, thì kiến trúc đó có thể hỗ trợ thiết kế hướng miền.

</template>
</Parallel>

<Parallel>
<template #en>

Other development styles have their place, but you must accept varying limits on complexity and flexibility. Failing to decouple the domain design can really be disastrous in certain settings. If you have a complex application and are committing to MODEL-DRIVEN DESIGN, bite the bullet, get the necessary experts, and avoid the SMART UI.

</template>
<template #vi>

Các phong cách phát triển khác có vị trí của chúng, nhưng bạn phải chấp nhận các giới hạn khác nhau về độ phức tạp và tính linh hoạt. Việc không tách rời thiết kế miền thực sự có thể thảm khốc trong một số cài đặt. Nếu bạn có một ứng dụng phức tạp và cam kết với THIẾT KẾ HƯỚNG MÔ HÌNH, hãy chấp nhận khó khăn, tìm các chuyên gia cần thiết và tránh SMART UI.

</template>
</Parallel>
