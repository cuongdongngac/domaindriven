---
title: "CORE DOMAIN"
description: "Core Domain — lõi của miền"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 15: Chưng cất mô hình (distillation)</span><span class=\"nav-en\">Chapter 15: Distillation</span></span>"
  link: "/ch15/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Generic Subdomain — miền phụ phổ thông</span><span class=\"nav-en\">GENERIC SUBDOMAINS</span></span>"
  link: "/ch15/generic-subdomains"
---

<BiHeading anchor="core-domain" en="CORE DOMAIN" vi="Core Domain — lõi của miền" />

<img class="fig-inline" src="/figs/ch15/misc-077.png" alt="illustration" />

<Parallel>
<template #en>

In designing a large system, there are so many contributing components, all complicated and all absolutely necessary to success, that the essence of the domain model, the real business asset, can be obscured and neglected.

</template>
<template #vi>

Trong thiết kế một hệ thống lớn, có quá nhiều thành phần đóng góp, tất cả đều phức tạp và đều hoàn toàn cần thiết cho thành công, đến mức bản chất của mô hình miền—tài sản kinh doanh thực sự—có thể bị che khuất và bị bỏ qua.

</template>
</Parallel>

<Parallel>
<template #en>

A system that is hard to understand is hard to change. The effect of a change is hard to foresee. A developer who wanders outside his or her own area of familiarity gets lost. (This is particularly true when bringing new people into a team, but even an established member of the team will struggle unless code is very expressive and organized.) This forces people to specialize. When developers confine their work to specific modules, it further reduces knowledge transfer. With the compartmentalization of work, smooth integration of the system suffers, and flexibility in assigning work is lost. Duplication crops up when a developer does not realize that a behavior already exists elsewhere, and so the system becomes even more complex.

</template>
<template #vi>

Một hệ thống khó hiểu thì khó thay đổi. Hậu quả của một thay đổi rất khó đoán trước. Lập trình viên đi lạc ra ngoài vùng quen thuộc của mình sẽ bị lạc đường. (Điều này đặc biệt đúng khi đưa người mới vào nhóm, nhưng ngay cả thành viên kỳ cựu cũng sẽ vật lộn nếu code không rõ ràng và có tổ chức.) Điều này buộc mọi người phải chuyên môn hóa. Khi lập trình viên giới hạn công việc của mình trong các module cụ thể, việc chuyển giao kiến thức càng bị thu hẹp hơn. Với sự phân vùng công việc như vậy, việc tích hợp hệ thống trở nên khó khăn và tính linh hoạt trong phân công công việc bị mất đi. Sự trùng lặp nảy sinh khi lập trình viên không nhận ra rằng một hành vi đã tồn tại ở nơi khác, khiến hệ thống ngày càng phức tạp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Those are some of the consequences of any design that is hard to understand, but there is another, equally serious risk from losing the big picture of the domain:

</template>
<template #vi>

Đó là một số hậu quả của bất kỳ thiết kế nào khó hiểu, nhưng còn một rủi ro nghiêm trọng không kém khi đánh mất bức tranh tổng thể của miền:

</template>
</Parallel>

<Parallel>
<template #en>

The harsh reality is that not all parts of the design are going to be equally refined. Priorities must be set. To make the domain model an asset, the model's critical core has to be sleek and fully leveraged to create application functionality. But scarce, highly skilled developers tend to gravitate to technical infrastructure or neatly definable domain problems that can be understood without specialized domain knowledge.

</template>
<template #vi>

Thực tế khắc nghiệt là không phải mọi phần của thiết kế đều được tinh chỉnh như nhau. Các ưu tiên phải được thiết lập. Để mô hình miền trở thành một tài sản, phần lõi quan trọng của mô hình phải gọn gàng và được khai thác triệt để để tạo ra chức năng ứng dụng. Tuy nhiên, các lập trình viên có kỹ năng cao—vốn khan hiếm—lại thường nghiêng về hạ tầng kỹ thuật hoặc các bài toán miền có thể định nghĩa gọn gàng mà không cần kiến thức miền chuyên sâu.

</template>
</Parallel>

<Parallel>
<template #en>

Such parts of the system seem interesting to computer scientists, and are perceived to build transferable professional skills and provide better resume material. The specialized core, that part of the model that really differentiates the application and makes it a business asset, typically ends up being put together by less skilled developers who work with DBAs to create a data schema and then code feature-by-feature without drawing on any conceptual power in the model at all.

</template>
<template #vi>

Những phần đó của hệ thống có vẻ thú vị với các nhà khoa học máy tính, và được xem là giúp xây dựng kỹ năng chuyên nghiệp có thể chuyển đổi và tạo ra hồ sơ tốt hơn. Phần lõi chuyên biệt—phần của mô hình thực sự tạo ra sự khác biệt cho ứng dụng và biến nó thành tài sản kinh doanh—thường kết thúc bằng việc được lắp ráp bởi những lập trình viên kém kỹ năng hơn, những người cùng DBA tạo ra schema dữ liệu rồi code từng tính năng một mà không hề tận dụng bất kỳ sức mạnh khái niệm nào trong mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

Poor design or implementation of this part of the software leads to an application that never does compelling things for the users, no matter how well the technical infrastructure works, no matter how nice the supporting features are. This insidious problem can take root when a project lacks a sharp picture of the overall design and the relative significance of the various parts.

</template>
<template #vi>

Thiết kế hoặc triển khai kém phần này của phần mềm dẫn đến một ứng dụng không bao giờ làm được điều gì thực sự hấp dẫn cho người dùng, dù hạ tầng kỹ thuật hoạt động tốt đến đâu, dù các tính năng hỗ trợ có đẹp đến mấy. Vấn đề ngấm ngầm này có thể bén rễ khi dự án thiếu một bức tranh rõ ràng về thiết kế tổng thể và tầm quan trọng tương đối của các phần.

</template>
</Parallel>

<Parallel>
<template #en>

One of the most successful projects I've joined initially suffered from this syndrome. The goal was to develop a very complex syndicated loan system. Most of the strong talent was happily working on database mapping layers and messaging interfaces while the business model was in the hands of developers new to object technology.

</template>
<template #vi>

Một trong những dự án thành công nhất mà tôi từng tham gia ban đầu cũng mắc phải hội chứng này. Mục tiêu là phát triển một hệ thống vay vốn hợp vốn rất phức tạp. Phần lớn nhân tài xuất sắc đang vui vẻ làm việc trên tầng ánh xạ cơ sở dữ liệu và giao diện nhắn tin, trong khi mô hình nghiệp vụ nằm trong tay những lập trình viên mới làm quen với công nghệ hướng đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

The single exception, an experienced object developer working on a domain problem, devised a way of attaching comments to any of the long-lived domain objects. These comments could be organized so that traders could see the rationale they or others recorded for some past decision. He also built an elegant user interface that gave intuitive access to the flexible features of the comment model.

</template>
<template #vi>

Ngoại lệ duy nhất là một lập trình viên hướng đối tượng giàu kinh nghiệm đang làm việc trên một bài toán miền—anh ta nghĩ ra cách gắn chú thích vào bất kỳ đối tượng miền tồn tại lâu dài nào. Các chú thích này có thể được tổ chức để các nhà giao dịch thấy được lý do mà họ hoặc người khác đã ghi lại cho một quyết định nào đó trong quá khứ. Anh ta cũng xây dựng một giao diện người dùng tinh tế, cho phép truy cập trực quan vào các tính năng linh hoạt của mô hình chú thích.

</template>
</Parallel>

<Parallel>
<template #en>

These features were useful and well designed. They went into production.

</template>
<template #vi>

Những tính năng đó hữu ích và được thiết kế tốt. Chúng đi vào sản xuất.

</template>
</Parallel>

<Parallel>
<template #en>

Unfortunately, they were peripheral. This talented developer modeled his interesting, generic way of commenting, implemented it cleanly, and put it into users' hands. Meanwhile an incompetent developer was turning the mission-critical "loan" module into an incomprehensible tangle that the project very nearly did not recover from.

</template>
<template #vi>

Thật không may, chúng lại là ngoại vi. Lập trình viên tài năng đó đã mô hình hóa cách chú thích thú vị và tổng quát của mình, triển khai nó gọn gàng, và đặt vào tay người dùng. Trong khi đó, một lập trình viên kém năng lực đang biến module "khoản vay" quan trọng sống còn thành một mớ hỗn độn khó hiểu mà dự án gần như không thể phục hồi được.

</template>
</Parallel>

<Parallel>
<template #en>

The planning process must drive resources to the most crucial points in the model and design. To do that, those points must be identified and understood by everyone during planning and development.

</template>
<template #vi>

Quá trình lập kế hoạch phải dồn nguồn lực vào những điểm then chốt nhất trong mô hình và thiết kế. Để làm được điều đó, những điểm đó phải được xác định và được mọi người hiểu rõ trong suốt quá trình lập kế hoạch và phát triển.

</template>
</Parallel>

<Parallel>
<template #en>

Those parts of the model distinctive and central to the purposes of the intended applications make up the CORE DOMAIN. The CORE DOMAIN is where the most value should be added in your system.

</template>
<template #vi>

Những phần của mô hình mang tính đặc thù và trung tâm đối với mục đích của các ứng dụng dự định tạo nên Core Domain. Core Domain là nơi nên tạo ra nhiều giá trị nhất trong hệ thống của bạn.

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

Boil the model down. Find the CORE DOMAIN and provide a means of easily distinguishing it from the mass of supporting model and code. Bring the most valuable and specialized concepts into sharp relief. Make the CORE small.

</template>
<template #vi>

Chưng cất mô hình xuống còn tinh chất. Tìm Core Domain và cung cấp phương tiện để dễ dàng phân biệt nó với khối lượng lớn của mô hình và code hỗ trợ. Đưa những khái niệm có giá trị và chuyên biệt nhất vào tầm nhìn rõ ràng. Giữ CORE nhỏ gọn.

</template>
</Parallel>

<Parallel>
<template #en>

Apply top talent to the CORE DOMAIN, and recruit accordingly. Spend the effort in the CORE to find a deep model and develop a supple design-sufficient to fulfill the vision of the system. Justify investment in any other part by how it supports the distilled CORE.

</template>
<template #vi>

Áp dụng nhân tài hàng đầu vào Core Domain, và tuyển dụng theo hướng đó. Dành công sức cho CORE để tìm ra mô hình sâu và phát triển thiết kế linh hoạt—đủ để hiện thực hóa tầm nhìn của hệ thống. Biện minh cho mọi khoản đầu tư vào bất kỳ phần nào khác bằng cách nó hỗ trợ Core đã được chưng cất.

</template>
</Parallel>

<Parallel>
<template #en>

Distilling the CORE DOMAIN is not easy, but it does lead to some easy decisions. You'll put a lot of effort into making your CORE distinctive, while keeping the rest of the design as generic as is practical. If you need to keep some aspect of your design secret as a competitive advantage, it is the CORE DOMAIN. There is no need to waste effort concealing the rest. And whenever a choice has to be made (due to time limitations) between two desirable refactorings, the one that most affects the CORE DOMAIN should be chosen first.

</template>
<template #vi>

Chưng cất Core Domain không dễ, nhưng nó dẫn đến một số quyết định dễ dàng. Bạn sẽ bỏ nhiều công sức để làm cho CORE trở nên đặc thù, trong khi giữ phần còn lại của thiết kế tổng quát nhất có thể. Nếu bạn cần giữ bí mật một khía cạnh nào đó trong thiết kế như một lợi thế cạnh tranh, đó chính là Core Domain. Không cần lãng phí công sức che giấu phần còn lại. Và bất cứ khi nào phải chọn (do hạn chế về thời gian) giữa hai lần tái cấu trúc đều mong muốn, nên chọn cái ảnh hưởng nhiều nhất đến Core Domain trước.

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

<img class="fig-inline" src="/figs/ch15/misc-078.png" alt="illustration" />

<Parallel>
<template #en>

The patterns in this chapter make the CORE DOMAIN easier to see and use and change.

</template>
<template #vi>

Các pattern trong chương này giúp Core Domain dễ nhìn thấy, dễ sử dụng và dễ thay đổi hơn.

</template>
</Parallel>

<BiHeading anchor="core-domain-s1" en="Choosing the CORE" vi="Chọn CORE" />

<Parallel>
<template #en>

We are looking at those parts of the model particular to representing your business domain and solving your business problems.

</template>
<template #vi>

Chúng ta đang xem xét những phần của mô hình đặc thù cho việc biểu diễn miền nghiệp vụ của bạn và giải quyết các bài toán nghiệp vụ của bạn.

</template>
</Parallel>

<Parallel>
<template #en>

The CORE DOMAIN you choose depends on your point of view. For example, many applications need a generic model of money that could represent various currencies and their exchange rates and conversions. On the other hand, an application to support currency trading might need a more elaborate model of money, which would be considered part of the CORE. Even in such a case, there may be a part of the money model that is very generic. As insight into the domain deepens with experience, the distillation process can continue by separating the generic money concepts and retaining only the specialized aspects of the model in the CORE DOMAIN.

</template>
<template #vi>

Core Domain bạn chọn phụ thuộc vào góc nhìn của bạn. Ví dụ, nhiều ứng dụng cần một mô hình tiền tệ tổng quát có thể biểu diễn các loại tiền tệ khác nhau, tỷ giá hối đoái và các phép chuyển đổi. Mặt khác, một ứng dụng hỗ trợ giao dịch ngoại tệ có thể cần một mô hình tiền tệ phức tạp hơn, và mô hình đó sẽ được xem là một phần của CORE. Ngay cả trong trường hợp đó, vẫn có thể có một phần của mô hình tiền tệ rất tổng quát. Khi hiểu biết về miền ngày càng sâu hơn theo kinh nghiệm, quá trình chưng cất có thể tiếp tục bằng cách tách các khái niệm tiền tệ tổng quát ra và chỉ giữ lại các khía cạnh chuyên biệt của mô hình trong Core Domain.

</template>
</Parallel>

<Parallel>
<template #en>

In a shipping application, the CORE could be the model of how cargoes are consolidated for shipping, how liability is transferred when containers change hands, or how a particular container is routed on various transports to reach its destination. In investment banking, the CORE could include the models of syndication of assets among assignees and participants.

</template>
<template #vi>

Trong một ứng dụng vận chuyển hàng hóa, CORE có thể là mô hình về cách hàng hóa được tổng hợp để vận chuyển, cách trách nhiệm pháp lý được chuyển giao khi container đổi chủ, hoặc cách một container cụ thể được định tuyến qua các phương tiện vận chuyển khác nhau để đến đích. Trong ngân hàng đầu tư, CORE có thể bao gồm các mô hình về việc hợp vốn tài sản giữa những người được phân công và các bên tham gia.

</template>
</Parallel>

<Parallel>
<template #en>

One application's CORE DOMAIN is another application's generic supporting component. Still, throughout one project, and usually throughout one company, a consistent CORE can be defined. Like every other part of the design, the identification of the CORE DOMAIN should evolve through iterations. The importance of a particular set of relationships might not be apparent at first. The objects that seem obviously central at first may turn out to have supporting roles.

</template>
<template #vi>

Core Domain của ứng dụng này là thành phần hỗ trợ tổng quát của ứng dụng khác. Dù vậy, trong suốt một dự án, và thường là trong toàn công ty, một CORE nhất quán vẫn có thể được định nghĩa. Cũng như mọi phần khác của thiết kế, việc xác định Core Domain cần tiến hóa qua các vòng lặp. Tầm quan trọng của một tập hợp quan hệ cụ thể có thể không rõ ràng ngay từ đầu. Những đối tượng có vẻ rõ ràng là trung tâm lúc đầu có thể hóa ra chỉ đóng vai trò hỗ trợ.

</template>
</Parallel>

<Parallel>
<template #en>

The discussion in the following sections, particularly GENERIC SUBDOMAINS, will give more guidelines for these decisions.

</template>
<template #vi>

Thảo luận trong các phần tiếp theo, đặc biệt là về Generic Subdomain, sẽ cung cấp thêm hướng dẫn cho những quyết định này.

</template>
</Parallel>

<Parallel>
<template #en>

**Who Does the Work?**

</template>
<template #vi>

**Ai làm công việc này?**

</template>
</Parallel>

<Parallel>
<template #en>

The most technically proficient members of project teams seldom have much knowledge of the domain. This limits their usefulness and reinforces the tendency to assign them to supporting components, sustaining a vicious circle in which lack of knowledge keeps them away from the work that would build domain knowledge.

</template>
<template #vi>

Những thành viên thành thạo kỹ thuật nhất trong nhóm dự án hiếm khi có nhiều kiến thức về miền. Điều này hạn chế sự hữu ích của họ và củng cố xu hướng giao họ cho các thành phần hỗ trợ, duy trì một vòng luẩn quẩn trong đó sự thiếu kiến thức ngăn họ tham gia vào công việc sẽ giúp xây dựng kiến thức miền.

</template>
</Parallel>

<Parallel>
<template #en>

It is essential to break this cycle by assembling a team matching up a set of strong developers who have a long-term commitment and an interest in becoming repositories of domain knowledge with one or more domain experts who know the business deeply. Domain design is interesting, technically challenging work when approached seriously, and developers can be found who see it this way.

</template>
<template #vi>

Điều cần thiết là phá vỡ vòng luẩn quẩn này bằng cách xây dựng một nhóm kết hợp những lập trình viên giỏi có cam kết lâu dài và mong muốn trở thành kho tri thức miền với một hoặc nhiều chuyên gia miền am hiểu sâu về nghiệp vụ. Thiết kế miền là công việc thú vị và đầy thách thức kỹ thuật khi được tiếp cận nghiêm túc, và có thể tìm được những lập trình viên nhìn nhận nó theo cách đó.

</template>
</Parallel>

<Parallel>
<template #en>

It is usually not practical to hire short-term, outside design expertise for the nuts and bolts of creating the CORE DOMAIN, because the team needs to accumulate domain knowledge, and a temporary member is a leak in the bucket. On the other hand, an expert in a teaching/mentoring role can be very valuable by helping the team build its domain design skills and facilitating the use of sophisticated principles that team members probably have not mastered.

</template>
<template #vi>

Thông thường không thực tế khi thuê chuyên môn thiết kế bên ngoài trong thời gian ngắn để làm những việc cơ bản tạo ra Core Domain, vì nhóm cần tích lũy kiến thức miền và một thành viên tạm thời giống như rò rỉ trong thùng nước. Mặt khác, một chuyên gia đóng vai trò giảng dạy/cố vấn có thể rất có giá trị bằng cách giúp nhóm xây dựng kỹ năng thiết kế miền và tạo điều kiện sử dụng những nguyên tắc tinh tế mà các thành viên nhóm có thể chưa nắm vững.

</template>
</Parallel>

<Parallel>
<template #en>

For similar reasons, it is unlikely that the CORE DOMAIN can be purchased. Efforts have been made to build industry-specific model frameworks, conspicuous examples being the semiconductor industry consortium SEMATECH's CIM framework for semiconductor manufacturing automation, and IBM's "San Francisco" frameworks for a wide range of businesses. Although this is a very enticing idea, so far the results have not been compelling, except perhaps as PUBLISHED LANGUAGES facilitating data interchange (see Chapter 14). The book Domain-Specific Application Frameworks (Fayad and Johnson 2000) gives an overview of the state of this art. As the field advances, more workable frameworks may be available.

</template>
<template #vi>

Vì những lý do tương tự, khó có khả năng Core Domain có thể được mua sẵn. Đã có những nỗ lực xây dựng các framework mô hình dành riêng cho ngành, ví dụ nổi bật là framework CIM của hiệp hội ngành bán dẫn SEMATECH cho tự động hóa sản xuất bán dẫn, và các framework "San Francisco" của IBM cho nhiều lĩnh vực kinh doanh. Mặc dù đây là ý tưởng rất hấp dẫn, cho đến nay kết quả chưa thực sự thuyết phục, ngoại trừ có thể là các PUBLISHED LANGUAGE tạo điều kiện trao đổi dữ liệu (xem Chương 14). Cuốn sách *Domain-Specific Application Frameworks* (Fayad và Johnson 2000) tổng quan về trình độ hiện tại của lĩnh vực này. Khi lĩnh vực tiến bộ, có thể sẽ có nhiều framework khả thi hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Even so, there is a more fundamental reason for caution: The greatest value of custom software comes from the total control of the CORE DOMAIN. A well-designed framework may be able to provide high-level abstractions that you can specialize for your use. It may save you from developing the more generic parts and leave you free to concentrate on the CORE. But if it constrains you more than that, then there are three likely possibilities.

</template>
<template #vi>

Dù vậy, có một lý do cơ bản hơn để thận trọng: Giá trị lớn nhất của phần mềm tùy chỉnh đến từ việc kiểm soát hoàn toàn Core Domain. Một framework được thiết kế tốt có thể cung cấp các trừu tượng cấp cao mà bạn có thể chuyên biệt hóa cho mục đích sử dụng của mình. Nó có thể giúp bạn không phải phát triển các phần tổng quát hơn và để bạn tự do tập trung vào CORE. Nhưng nếu nó ràng buộc bạn nhiều hơn thế, thì có ba khả năng có thể xảy ra.

</template>
</Parallel>

<Parallel>
<template #en>

1. You are losing an essential software asset. Back off restrictive frameworks in your CORE DOMAIN.
2. The area treated by the framework is not as pivotal as you thought. Redraw the boundaries of the CORE DOMAIN to the truly distinctive part of the model.
3. You don't have special needs in your CORE DOMAIN. Consider a lower-risk solution, such as purchasing software to integrate with your applications.

</template>
<template #vi>

1. Bạn đang mất đi một tài sản phần mềm thiết yếu. Hãy rút lui khỏi các framework hạn chế trong Core Domain của bạn.
2. Vùng mà framework xử lý không quan trọng như bạn nghĩ. Vẽ lại ranh giới của Core Domain về phần thực sự đặc thù của mô hình.
3. Bạn không có nhu cầu đặc biệt trong Core Domain. Hãy xem xét một giải pháp ít rủi ro hơn, chẳng hạn như mua phần mềm để tích hợp với các ứng dụng của bạn.

</template>
</Parallel>

<Parallel>
<template #en>

One way or another, creating distinctive software comes back to a stable team accumulating specialized knowledge and crunching it into a rich model. No shortcuts. No magic bullets.

</template>
<template #vi>

Dù theo cách nào, việc tạo ra phần mềm đặc thù cuối cùng đều quay về một nhóm ổn định tích lũy kiến thức chuyên biệt và nén nó vào một mô hình phong phú. Không có đường tắt. Không có phép màu.

</template>
</Parallel>

<BiHeading anchor="core-domain-s2" en="An Escalation of Distillations" vi="Thang leo của các lần chưng cất" />

<Parallel>
<template #en>

The various distillation techniques that make up the rest of this chapter can be applied in almost any order, but there is a range in how radically they modify the design.

</template>
<template #vi>

Các kỹ thuật chưng cất khác nhau tạo nên phần còn lại của chương này có thể được áp dụng theo hầu hết mọi thứ tự, nhưng mức độ chúng thay đổi thiết kế có sự khác biệt đáng kể.

</template>
</Parallel>

<Parallel>
<template #en>

A simple DOMAIN VISION STATEMENT communicates the basic concepts and their value with a minimum investment. The HIGHLIGHTED CORE can improve communication and help guide decision making-and still requires little or no modification to the design.

</template>
<template #vi>

Một Domain Vision Statement đơn giản truyền đạt các khái niệm cơ bản và giá trị của chúng với đầu tư tối thiểu. Highlighted Core có thể cải thiện giao tiếp và giúp định hướng việc ra quyết định—và vẫn đòi hỏi ít hoặc không cần sửa đổi thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

More aggressive refactoring and repackaging explicitly separate GENERIC SUBDOMAINS, which can then be dealt with individually. COHESIVE MECHANISMS can be encapsulated with versatile, communicative, and supple design. Removing these distractions disentangles the CORE.

</template>
<template #vi>

Tái cấu trúc và đóng gói lại mạnh tay hơn sẽ tách rõ ràng các Generic Subdomain, rồi có thể xử lý chúng độc lập. Các Cohesive Mechanism có thể được đóng gói với thiết kế linh hoạt, rõ ràng và dễ uốn. Loại bỏ những yếu tố gây nhiễu này giúp gỡ rối CORE.

</template>
</Parallel>

<Parallel>
<template #en>

Repackaging a SEGREGATED CORE makes the CORE directly visible, even in the code, and facilitates future work on the CORE model.

</template>
<template #vi>

Đóng gói lại một Segregated Core làm cho CORE hiển thị trực tiếp, ngay cả trong code, và tạo điều kiện cho công việc tương lai trên mô hình CORE.

</template>
</Parallel>

<Parallel>
<template #en>

And most ambitious is the ABSTRACT CORE, which expresses the most fundamental concepts and relationships in a pure form (and requires extensive reorganizing and refactoring of the model).

</template>
<template #vi>

Và tham vọng nhất là Abstract Core, diễn đạt các khái niệm và quan hệ cơ bản nhất ở dạng thuần túy (và đòi hỏi tổ chức lại và tái cấu trúc mô hình một cách rộng rãi).

</template>
</Parallel>

<Parallel>
<template #en>

Each of these techniques requires a successively greater commitment, but a knife gets sharper as its blade is ground finer. Successive distillation of a domain model produces an asset that gives the project speed, agility, and precision of execution.

</template>
<template #vi>

Mỗi kỹ thuật này đòi hỏi cam kết ngày càng lớn hơn, nhưng con dao càng mài mỏng lưỡi thì càng sắc. Chưng cất liên tiếp mô hình miền tạo ra một tài sản mang lại cho dự án tốc độ, sự linh hoạt và độ chính xác trong thực thi.

</template>
</Parallel>

<Parallel>
<template #en>

To start, we can boil off the least distinctive aspects of the model. GENERIC SUBDOMAINS provide a contrast to the CORE DOMAIN that clarifies the meaning of each . . . .

</template>
<template #vi>

Để bắt đầu, chúng ta có thể chưng cất bỏ những khía cạnh ít đặc thù nhất của mô hình. Các Generic Subdomain tạo ra sự tương phản với Core Domain giúp làm rõ ý nghĩa của từng phần . . .

</template>
</Parallel>
