---
title: "CUSTOMER/SUPPLIER DEVELOPMENT TEAMS"
description: "Đôi đội phát triển khách hàng/nhà cung cấp"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Shared Kernel — nhân chia sẻ</span><span class=\"nav-en\">SHARED KERNEL</span></span>"
  link: "/ch14/shared-kernel"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Conformist — lấy theo mô hình khác</span><span class=\"nav-en\">CONFORMIST</span></span>"
  link: "/ch14/conformist"
---

<BiHeading anchor="customer-supplier-development-teams" en="CUSTOMER/SUPPLIER DEVELOPMENT TEAMS" vi="Đôi đội phát triển khách hàng/nhà cung cấp" />

<img class="fig-inline" src="/figs/ch14/misc-068.png" alt="illustration" />

<Parallel>
<template #en>

Often one subsystem essentially feeds another; the "downstream" component performs analysis or other functions that feed back very little into the "upstream" component, and all dependencies go one way. The two subsystems commonly serve very different user communities, who do different jobs, where different models may be useful. The tool set may also be different, so that program code cannot be shared.

</template>
<template #vi>

Thường thì một hệ thống con về cơ bản cung cấp dữ liệu cho hệ thống khác; component "hạ nguồn" thực hiện phân tích hoặc các chức năng khác nhưng hầu như không phản hồi lại vào component "thượng nguồn", và tất cả các phụ thuộc chỉ đi một chiều. Hai hệ thống con thường phục vụ các cộng đồng người dùng rất khác nhau, làm các công việc khác nhau, nơi các model khác nhau có thể hữu ích. Bộ công cụ cũng có thể khác nhau, vì vậy code chương trình không thể được chia sẻ.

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

Upstream and downstream subsystems separate naturally into two BOUNDED CONTEXTS. This is especially true when the two components require different skills or employ a different tool set for implementation. Translation is easier for having to operate in one direction only. But problems can emerge, depending on the political relationship of the two teams.

</template>
<template #vi>

Các hệ thống con thượng nguồn và hạ nguồn tách biệt tự nhiên thành hai BOUNDED CONTEXT. Điều này đặc biệt đúng khi hai component yêu cầu các kỹ năng khác nhau hoặc sử dụng bộ công cụ khác nhau để triển khai. Dịch thuật dễ dàng hơn khi chỉ cần hoạt động theo một hướng. Nhưng các vấn đề có thể xuất hiện, tùy thuộc vào mối quan hệ chính trị của hai nhóm.

</template>
</Parallel>

<Parallel>
<template #en>

The freewheeling development of the upstream team can be cramped if the downstream team has veto power over changes, or if procedures for requesting changes are too cumbersome. The upstream team may even be inhibited, worried about breaking the downstream system. Meanwhile, the downstream team can be helpless, at the mercy of upstream priorities.

</template>
<template #vi>

Sự phát triển tự do của nhóm thượng nguồn có thể bị hạn chế nếu nhóm hạ nguồn có quyền phủ quyết đối với các thay đổi, hoặc nếu các thủ tục yêu cầu thay đổi quá phức tạp. Nhóm thượng nguồn thậm chí có thể bị ức chế, lo lắng về việc phá vỡ hệ thống hạ nguồn. Trong khi đó, nhóm hạ nguồn có thể bất lực, phụ thuộc vào ưu tiên thượng nguồn.

</template>
</Parallel>

<Parallel>
<template #en>

Downstream needs things from upstream, but upstream is not responsible for downstream deliverables. It takes a lot of extra effort to anticipate what will affect the other team, and human nature being what it is, and time pressures being what they are, well . . . . It makes everyone's life easier to formalize the relationship between the teams. The process can be organized to balance the needs of the two user communities and schedule work on features needed downstream.

</template>
<template #vi>

Hạ nguồn cần mọi thứ từ thượng nguồn, nhưng thượng nguồn không chịu trách nhiệm về các deliverable của hạ nguồn. Cần rất nhiều nỗ lực bổ sung để dự đoán những gì sẽ ảnh hưởng đến nhóm kia, và bản chất con người như vậy, áp lực thời gian như vậy, thì... Sẽ dễ dàng hơn cho mọi người khi chính thức hóa mối quan hệ giữa các nhóm. Quy trình có thể được tổ chức để cân bằng nhu cầu của hai cộng đồng người dùng và lên lịch công việc trên các tính năng cần thiết cho hạ nguồn.

</template>
</Parallel>

<Parallel>
<template #en>

On an Extreme Programming project, there already is a mechanism in place for doing just that: the iteration planning process. All we have to do is define the relationship between the two teams in terms of the planning process. Representatives of the downstream team can function much like the user representatives, joining them in planning sessions, discussing directly with their fellow "customers" the tradeoffs for the tasks they want. The result is an iteration plan for the supplier team that includes tasks the downstream team needs most or defers tasks by agreement, so there is no expectation of delivery.

</template>
<template #vi>

Trong một dự án Extreme Programming, đã có sẵn một cơ chế để làm điều đó: quy trình lập kế hoạch vòng lặp. Tất cả chúng ta cần làm là định nghĩa mối quan hệ giữa hai nhóm theo quy trình lập kế hoạch. Đại diện của nhóm hạ nguồn có thể hoạt động giống như đại diện người dùng, tham gia cùng họ trong các buổi lập kế hoạch, thảo luận trực tiếp với những "khách hàng" đồng nghiệp về sự đánh đổi cho các nhiệm vụ họ muốn. Kết quả là một kế hoạch vòng lặp cho nhóm nhà cung cấp bao gồm các nhiệm vụ mà nhóm hạ nguồn cần nhất hoặc trì hoãn các nhiệm vụ theo thỏa thuận, vì vậy không có kỳ vọng về việc giao hàng.

</template>
</Parallel>

<Parallel>
<template #en>

If a process other than XP is used, whatever analogous method serves to balance the concerns of different users can be expanded to include the downstream application's needs.

</template>
<template #vi>

Nếu quy trình khác XP được sử dụng, bất kỳ phương pháp tương tự nào phục vụ để cân bằng các mối quan tâm của người dùng khác nhau có thể được mở rộng để bao gồm nhu cầu của ứng dụng hạ nguồn.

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

Establish a clear customer/supplier relationship between the two teams. In planning sessions, make the downstream team play the customer role to the upstream team. Negotiate and budget tasks for downstream requirements so that everyone understands the commitment and schedule.

</template>
<template #vi>

Thiết lập mối quan hệ khách hàng/nhà cung cấp rõ ràng giữa hai nhóm. Trong các buổi lập kế hoạch, làm cho nhóm hạ nguồn đóng vai khách hàng đối với nhóm thượng nguồn. Thương lượng và lập ngân sách các nhiệm vụ cho các yêu cầu hạ nguồn để mọi người hiểu cam kết và lịch trình.

</template>
</Parallel>

<Parallel>
<template #en>

Jointly develop automated acceptance tests that will validate the interface expected. Add these tests to the upstream team's test suite, to be run as part of its continuous integration. This testing will free the upstream team to make changes without fear of side effects downstream.

</template>
<template #vi>

Cùng nhau phát triển các bài kiểm tra chấp nhận tự động để xác nhận giao diện được mong đợi. Thêm các bài kiểm tra này vào bộ kiểm tra của nhóm thượng nguồn, để chạy như một phần của tích hợp liên tục. Việc kiểm tra này sẽ giải phóng nhóm thượng nguồn để thực hiện thay đổi mà không sợ có tác dụng phụ ở hạ nguồn.

</template>
</Parallel>

<Parallel>
<template #en>

During the iteration, the downstream team members need to be available to the upstream developers just as conventional customers are, to answer questions and help resolve problems.

</template>
<template #vi>

Trong quá trình vòng lặp, các thành viên nhóm hạ nguồn cần có mặt cho các lập trình viên thượng nguồn giống như khách hàng thông thường, để trả lời câu hỏi và giúp giải quyết vấn đề.

</template>
</Parallel>

<Parallel>
<template #en>

Automating the acceptance tests is a vital part of this customer relationship. Even on the most cooperative project, although the customer can identify and communicate its dependencies, and the supplier can diligently try to communicate changes, without tests, surprises will happen. They will disrupt the downstream team's work and force the upstream team to take on unscheduled, emergency fixes. Instead, have the customer team, in collaboration with the supplier team, develop automated acceptance tests that will validate the interface it expects. The upstream team will run these tests as part of its standard test suite. Any change to these tests calls for communication with the other team, because changing the tests implies changing the interface.

</template>
<template #vi>

Tự động hóa các bài kiểm tra chấp nhận là một phần quan trọng của mối quan hệ khách hàng này. Ngay cả trên dự án hợp tác nhất, mặc dù khách hàng có thể xác định và truyền đạt các phụ thuộc của mình, và nhà cung cấp có thể cần mẫn cố gắng truyền đạt các thay đổi, nhưng không có bài kiểm tra, sự bất ngờ sẽ xảy ra. Chúng sẽ làm gián đoạn công việc của nhóm hạ nguồn và buộc nhóm thượng nguồn phải thực hiện các sửa chữa khẩn cấp ngoài lịch trình. Thay vào đó, hãy để nhóm khách hàng, hợp tác với nhóm nhà cung cấp, phát triển các bài kiểm tra chấp nhận tự động để xác nhận giao diện mà họ mong đợi. Nhóm thượng nguồn sẽ chạy các bài kiểm tra này như một phần của bộ kiểm tra chuẩn. Bất kỳ thay đổi nào với các bài kiểm tra này đòi hỏi giao tiếp với nhóm kia, vì việc thay đổi bài kiểm tra ngụ ý thay đổi giao diện.

</template>
</Parallel>

<Parallel>
<template #en>

Customer/supplier relationships also emerge between projects in separate companies, in situations where a single customer is very important to the business of the supplier. The tail can wag the dog: an influential customer can make demands that are important to the upstream project's success, but those demands can also be disruptive to the upstream project's development. Both parties benefit from the formalization of the process of responding to requirements, because the cost/benefit trade-offs are even harder to see in external relationships than they are in the internal IT situation.

</template>
<template #vi>

Mối quan hệ khách hàng/nhà cung cấp cũng xuất hiện giữa các dự án ở các công ty riêng biệt, trong các tình huống mà một khách hàng duy nhất rất quan trọng đối với hoạt động kinh doanh của nhà cung cấp. Cái đuôi có thể vẫy chó: một khách hàng có ảnh hưởng có thể đưa ra các yêu cầu quan trọng đối với sự thành công của dự án thượng nguồn, nhưng những yêu cầu đó cũng có thể gây gián đoạn cho việc phát triển dự án thượng nguồn. Cả hai bên đều được hưởng lợi từ việc chính thức hóa quy trình phản hồi các yêu cầu, vì các sự đánh đổi chi phí/lợi ích còn khó thấy hơn trong các mối quan hệ bên ngoài so với tình huống IT nội bộ.

</template>
</Parallel>

<Parallel>
<template #en>

There are two crucial elements to this pattern.

</template>
<template #vi>

Có hai yếu tố quan trọng trong mẫu này.

</template>
</Parallel>

<Parallel>
<template #en>

1. The relationship must be that of customer and supplier, with the implication that the customer's needs are paramount. Because the downstream team is not the only customer, the different customers' demands have to be balanced in negotiation-but they remain priorities. This situation is in contrast to the poor-cousin relationship that often emerges, in which the downstream team has to come begging to the upstream team for its needs.
2. There must be an automated test suite that allows the upstream team to change its code without fear of breaking the downstream, and lets the downstream team concentrate on its own work without constantly monitoring the upstream team.

</template>
<template #vi>

1. Mối quan hệ phải là mối quan hệ khách hàng và nhà cung cấp, với hàm ý rằng nhu cầu của khách hàng là tối quan trọng. Vì nhóm hạ nguồn không phải là khách hàng duy nhất, các yêu cầu của các khách hàng khác nhau phải được cân bằng trong đàm phán — nhưng chúng vẫn là ưu tiên. Tình huống này trái ngược với mối quan hệ "người anh em nghèo" thường xuất hiện, trong đó nhóm hạ nguồn phải đi cầu xin nhóm thượng nguồn đáp ứng nhu cầu của họ.
2. Phải có một bộ kiểm tra tự động cho phép nhóm thượng nguồn thay đổi code mà không sợ phá vỡ hạ nguồn, và cho phép nhóm hạ nguồn tập trung vào công việc của mình mà không phải liên tục theo dõi nhóm thượng nguồn.

</template>
</Parallel>

<Parallel>
<template #en>

In a relay race, the forward runner can't be looking backward all the time, checking. He or she has to be able to trust the baton carrier to make the handoff precisely, or else the team will be hopelessly slowed down.

</template>
<template #vi>

Trong cuộc đua tiếp sức, người chạy phía trước không thể nhìn về phía sau mọi lúc để kiểm tra. Anh ấy hoặc cô ấy phải có thể tin tưởng người cầm gậy để chuyển giao chính xác, nếu không nhóm sẽ bị chậm lại một cách vô vọng.

</template>
</Parallel>

<BiHeading anchor="customer-supplier-development-teams-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="customer-supplier-development-teams-s2" en="Yield Analysis Versus Booking" vi="Phân tích lợi nhuận so với Đặt chỗ" />

<Parallel>
<template #en>

Back to our trusty shipping example. A highly specialized team has been set up to analyze all the bookings that flow through the firm, to see how to maximize income. Team members might find that ships have empty space and might recommend more overbooking. They might find that the ships are filling up with bulk freight early, forcing the company to turn away more lucrative specialty cargoes. In that case they might recommend reserving space for these types of cargo or raising prices on the bulk freight.

</template>
<template #vi>

Quay lại ví dụ vận chuyển đáng tin cậy của chúng ta. Một nhóm chuyên biệt cao đã được thành lập để phân tích tất cả các đặt chỗ chạy qua công ty, để xem cách tối đa hóa thu nhập. Các thành viên nhóm có thể thấy rằng tàu có không gian trống và có thể khuyến nghị đặt chỗ quá mức hơn. Họ có thể thấy rằng các tàu đang lấp đầy với hàng hóa cồng kềnh từ sớm, buộc công ty phải từ chối các hàng hóa đặc biệt sinh lời hơn. Trong trường hợp đó, họ có thể khuyến nghị dành không gian cho các loại hàng hóa này hoặc tăng giá vận chuyển hàng hóa cồng kềnh.

</template>
</Parallel>

<Parallel>
<template #en>

To do this analysis, they use their own complex models. For implementation, they use a data warehouse with tools for building analytical models. And they need lots of information from the Booking application.

</template>
<template #vi>

Để thực hiện phân tích này, họ sử dụng các model phức tạp của riêng họ. Để triển khai, họ sử dụng kho dữ liệu với các công cụ để xây dựng các model phân tích. Và họ cần nhiều thông tin từ ứng dụng Đặt chỗ.

</template>
</Parallel>

<Parallel>
<template #en>

From the start, it is clear that these are two BOUNDED CONTEXTS, because they use different implementation tools and, most important, different domain models. What should the relationship between them be?

</template>
<template #vi>

Ngay từ đầu, rõ ràng đây là hai BOUNDED CONTEXT, vì họ sử dụng các công cụ triển khai khác nhau và, quan trọng hơn, các domain model khác nhau. Mối quan hệ giữa chúng nên là gì?

</template>
</Parallel>

<Parallel>
<template #en>

A SHARED KERNEL might seem logical, because yield analysis is interested in a subset of the Booking's model, and their own model has some overlapping concepts of cargos, prices, and so on. But SHARED KERNEL is difficult in a case where different implementation technologies are being used. Besides, the modeling needs of the yield analysis team are quite specialized, and they continuously play with their models and try alternative ones. They may well be better off translating what they need from the Booking CONTEXT into their own. (On the other hand, if they can use a SHARED KERNEL, their translation burden will be much lighter. They will still have to reimplement the model and translate the data to the new implementation, but if the model is the same, the transfer should be simple.)

</template>
<template #vi>

SHARED KERNEL có vẻ hợp lý, vì phân tích lợi nhuận quan tâm đến một tập con của model Đặt chỗ, và model riêng của họ có một số khái niệm chồng lấp về hàng hóa, giá cả, v.v. Nhưng SHARED KERNEL khó khăn trong trường hợp các công nghệ triển khai khác nhau đang được sử dụng. Ngoài ra, nhu cầu modeling của nhóm phân tích lợi nhuận khá chuyên biệt, và họ liên tục chơi với model và thử các model thay thế. Họ có thể tốt hơn khi dịch những gì họ cần từ Booking CONTEXT sang model của riêng họ. (Mặt khác, nếu họ có thể sử dụng SHARED KERNEL, gánh nặng dịch thuật của họ sẽ nhẹ hơn nhiều. Họ vẫn sẽ phải tái triển khai model và dịch dữ liệu sang triển khai mới, nhưng nếu model giống nhau, việc chuyển giao sẽ đơn giản.)

</template>
</Parallel>

<Parallel>
<template #en>

The Booking application has no dependency on the yield analysis, because there is no intention of automatically adjusting policies. Human specialists will make the decisions and convey them to the needed people and systems. So we have an upstream/downstream relationship. What downstream needs is this:

</template>
<template #vi>

Ứng dụng Đặt chỗ không có sự phụ thuộc vào phân tích lợi nhuận, vì không có ý định tự động điều chỉnh các chính sách. Các chuyên gia con người sẽ đưa ra các quyết định và truyền đạt chúng đến những người và hệ thống cần thiết. Vì vậy chúng ta có mối quan hệ thượng nguồn/hạ nguồn. Những gì hạ nguồn cần là:

</template>
</Parallel>

<Parallel>
<template #en>

1. Some data not needed by any booking operation
2. Some stability in database schema (or at least reliable notification of change) or an export utility

</template>
<template #vi>

1. Một số dữ liệu không cần thiết cho bất kỳ hoạt động đặt chỗ nào
2. Một số ổn định trong schema cơ sở dữ liệu (hoặc ít nhất là thông báo đáng tin cậy về thay đổi) hoặc một tiện ích xuất khẩu

</template>
</Parallel>

<Parallel>
<template #en>

Fortunately, the project manager of the Booking application development team is motivated to help the yield analysis team. This could have been a problem, because the operations department that actually does day-to-day booking reports to a different vice president than the people who actually do yield analysis. But the upper management cares deeply about yield management and, having seen past cooperation problems between the two departments, structured the software development project so that the project managers of both teams report to the same person.

</template>
<template #vi>

May mắn thay, quản lý dự án của nhóm phát triển ứng dụng Đặt chỗ có động lực để giúp nhóm phân tích lợi nhuận. Điều này có thể là vấn đề, vì bộ phận vận hành thực sự thực hiện đặt chỗ hàng ngày báo cáo cho một phó chủ tịch khác so với những người thực sự thực hiện phân tích lợi nhuận. Nhưng ban quản lý cấp cao quan tâm sâu sắc đến quản lý lợi nhuận và, sau khi thấy các vấn đề hợp tác trong quá khứ giữa hai bộ phận, đã cấu trúc dự án phát triển phần mềm sao cho các quản lý dự án của cả hai nhóm đều báo cáo cho cùng một người.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore, all the requirements are in place to apply CUSTOMER/ SUPPLIER DEVELOPMENT TEAMS.

</template>
<template #vi>

Do đó, tất cả các yêu cầu đã có sẵn để áp dụng CUSTOMER/SUPPLIER DEVELOPMENT TEAMS.

</template>
</Parallel>

<Parallel>
<template #en>

I've seen this scenario evolve in multiple places, where analysis software developers and operations software developers had a customer/supplier relationship. When the upstream team members thought of their role as serving a customer, things worked out pretty well. It was almost always organized informally, and in each case it worked out about as well as the personal relationship of the two project managers.

</template>
<template #vi>

Tôi đã thấy kịch bản này phát triển ở nhiều nơi, nơi các lập trình viên phần mềm phân tích và lập trình viên phần mềm vận hành có mối quan hệ khách hàng/nhà cung cấp. Khi các thành viên nhóm thượng nguồn coi vai trò của họ là phục vụ một khách hàng, mọi thứ diễn ra khá tốt. Nó hầu như luôn được tổ chức không chính thức, và trong mỗi trường hợp nó diễn ra tốt đẹp tương ứng với mối quan hệ cá nhân của hai quản lý dự án.

</template>
</Parallel>

<Parallel>
<template #en>

On one XP project, I saw this relationship formalized in the sense that, for each iteration, representatives of the downstream team played the "planning game" in the role of customers, huddling with the more conventional customer representatives (of application functionality) to negotiate which tasks made it into the iteration plan. This project was at a small company, and so the nearest shared boss was not far up the chain. It worked very well.

</template>
<template #vi>

Trong một dự án XP, tôi đã thấy mối quan hệ này được chính thức hóa theo nghĩa là, trong mỗi vòng lặp, đại diện của nhóm hạ nguồn đóng "trò chơi lập kế hoạch" trong vai khách hàng, ngồi cùng với các đại diện khách hàng thông thường hơn (về chức năng ứng dụng) để đàm phán những nhiệm vụ nào đưa vào kế hoạch vòng lặp. Dự án này ở một công ty nhỏ, vì vậy người sếp chung gần nhất không xa trong chuỗi. Nó hoạt động rất tốt.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-069.png" alt="illustration" />

<Parallel>
<template #en>

CUSTOMER/SUPPLIER TEAMS are more likely to succeed if the two teams work under the same management, so that ultimately they do share goals, or where they are in different companies that actually have those roles. When there is nothing to motivate the upstream team, the situation is very different . . . .

</template>
<template #vi>

CUSTOMER/SUPPLIER TEAMS có nhiều khả năng thành công hơn nếu hai nhóm làm việc dưới cùng một ban quản lý, để cuối cùng họ chia sẻ mục tiêu, hoặc khi họ ở các công ty khác nhau thực sự có những vai đó. Khi không có gì để thúc đẩy nhóm thượng nguồn, tình huống rất khác...

</template>
</Parallel>

