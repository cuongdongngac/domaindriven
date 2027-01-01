---
title: "GENERIC SUBDOMAINS"
description: "Generic Subdomain — miền phụ phổ thông"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Core Domain — lõi của miền</span><span class=\"nav-en\">CORE DOMAIN</span></span>"
  link: "/ch15/core-domain"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tuyên ngôn tầm nhìn miền</span><span class=\"nav-en\">DOMAIN VISION STATEMENT</span></span>"
  link: "/ch15/domain-vision-statement"
---

<BiHeading anchor="generic-subdomains" en="GENERIC SUBDOMAINS" vi="Generic Subdomain — miền phụ phổ thông" />

<Parallel>
<template #en>

Some parts of the model add complexity without capturing or communicating specialized knowledge. Anything extraneous makes the CORE DOMAIN harder to discern and understand. The model clogs up with general principles everyone knows or details that belong to specialties which are not your primary focus but play a supporting role. Yet, however generic, these other elements are essential to the functioning of the system and the full expression of the model.

</template>
<template #vi>

Một số phần của mô hình làm tăng độ phức tạp mà không nắm bắt hay truyền đạt kiến thức chuyên biệt. Bất cứ điều gì không cần thiết đều khiến Core Domain khó phân biệt và hiểu hơn. Mô hình bị tắc nghẽn bởi các nguyên tắc chung ai cũng biết hoặc những chi tiết thuộc về các lĩnh vực chuyên biệt không phải trọng tâm chính của bạn nhưng đóng vai trò hỗ trợ. Thế nhưng, dù tổng quát đến đâu, những yếu tố khác này vẫn thiết yếu cho hoạt động của hệ thống và sự biểu đạt đầy đủ của mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

There is a part of your model that you would like to take for granted. It is undeniably part of the domain model, but it abstracts concepts that would probably be needed for a great many businesses. For example, a corporate organization chart is needed in some form by businesses as diverse as shipping, banking, or manufacturing. For another example, many applications track receivables, expense ledgers, and other financial matters that could all be handled using a generic accounting model.

</template>
<template #vi>

Có một phần của mô hình mà bạn muốn coi là hiển nhiên. Nó chắc chắn là một phần của mô hình miền, nhưng nó trừu tượng hóa những khái niệm mà rất nhiều doanh nghiệp khác nhau có thể cần đến. Ví dụ, sơ đồ tổ chức doanh nghiệp ở một dạng nào đó được cần bởi các doanh nghiệp đa dạng như vận chuyển, ngân hàng hay sản xuất. Ví dụ khác, nhiều ứng dụng theo dõi khoản phải thu, sổ chi phí và các vấn đề tài chính khác—tất cả đều có thể xử lý bằng một mô hình kế toán tổng quát.

</template>
</Parallel>

<Parallel>
<template #en>

Often a great deal of effort is spent on peripheral issues in the domain. I personally have witnessed two separate projects that have employed their best developers for weeks in redesigning dates and times with time zones. While such components must work, they are not the conceptual core of the system.

</template>
<template #vi>

Thường thì rất nhiều công sức bị tiêu tốn vào các vấn đề ngoại vi trong miền. Cá nhân tôi đã chứng kiến hai dự án riêng biệt đã dùng các lập trình viên giỏi nhất của họ trong nhiều tuần để thiết kế lại việc xử lý ngày giờ theo múi giờ. Mặc dù những thành phần đó phải hoạt động được, chúng không phải là lõi khái niệm của hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

Even if such a generic model element is deemed critical, the overall domain model needs to make prominent the most valueadding and special aspects of your system, and needs to be structured to give that part as much power as possible. This is hard to do when the CORE is mixed with all the interrelated factors.

</template>
<template #vi>

Dù một yếu tố mô hình tổng quát như vậy được xem là quan trọng, mô hình miền tổng thể vẫn cần làm nổi bật các khía cạnh tạo ra nhiều giá trị nhất và đặc thù nhất của hệ thống, đồng thời cần được cấu trúc để trao cho phần đó nhiều sức mạnh nhất có thể. Điều này khó thực hiện khi CORE bị trộn lẫn với tất cả các yếu tố liên quan chằng chịt.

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

Identify cohesive subdomains that are not the motivation for your project. Factor out generic models of these subdomains and place them in separate MODULES. Leave no trace of your specialties in them.

</template>
<template #vi>

Xác định các miền phụ gắn kết không phải là động lực của dự án của bạn. Tách các mô hình tổng quát của những miền phụ này ra và đặt chúng vào các MODULE riêng. Đừng để lại bất kỳ dấu vết nào của các đặc thù riêng của bạn trong đó.

</template>
</Parallel>

<Parallel>
<template #en>

Once they have been separated, give their continuing development lower priority than the CORE DOMAIN, and avoid assigning your core developers to the tasks (because they will gain little domain knowledge from them). Also consider off-the-shelf solutions or published models for these GENERIC SUBDOMAINS.

</template>
<template #vi>

Sau khi chúng đã được tách ra, hãy ưu tiên phát triển tiếp theo thấp hơn Core Domain, và tránh giao những nhiệm vụ này cho các lập trình viên nòng cốt (vì họ sẽ thu được rất ít kiến thức miền từ đó). Cũng hãy xem xét các giải pháp có sẵn hoặc các mô hình đã công bố cho những Generic Subdomain này.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch15/misc-079.png" alt="illustration" />

<Parallel>
<template #en>

You may have a few extra options when developing these packages.

</template>
<template #vi>

Bạn có thể có thêm một số lựa chọn khi phát triển các gói này.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s1" en="Option 1: An Off-the-Shelf Solution" vi="Lựa chọn 1: Giải pháp có sẵn" />

<Parallel>
<template #en>

Sometimes you can buy an implementation or use open source code.

</template>
<template #vi>

Đôi khi bạn có thể mua một bản triển khai hoặc sử dụng mã nguồn mở.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s2" en="Advantages" vi="Ưu điểm" />

<Parallel>
<template #en>

- Less code to develop.
- Maintenance burden externalized.
- Code is probably more mature, used in multiple places, and therefore more bulletproof and complete than homegrown code.

</template>
<template #vi>

- Ít code cần phát triển hơn.
- Gánh nặng bảo trì được chuyển ra bên ngoài.
- Code có thể hoàn thiện hơn, được dùng ở nhiều nơi, và do đó đáng tin cậy và đầy đủ hơn code tự viết.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s3" en="Disadvantages" vi="Nhược điểm" />

<Parallel>
<template #en>

- You still have to spend the time to evaluate it and understand it before using it.
- Quality control being what it is in our industry, you can't count on it being correct and stable.
- It may be overengineered for your purposes; integration could be more work than a minimalist homegrown implementation.
- Foreign elements don't usually integrate smoothly. There may be a distinct BOUNDED CONTEXT. Even if not, it may be difficult to smoothly reference ENTITIES from your other packages.
- It may introduce platform dependencies, compiler version dependencies, and so on.

</template>
<template #vi>

- Bạn vẫn phải bỏ thời gian đánh giá và tìm hiểu nó trước khi sử dụng.
- Với kiểm soát chất lượng như trong ngành của chúng ta, bạn không thể chắc chắn rằng nó đúng và ổn định.
- Nó có thể được thiết kế quá mức cho mục đích của bạn; tích hợp có thể tốn công hơn một bản triển khai tự viết tối giản.
- Các yếu tố ngoại lai thường không tích hợp suôn sẻ. Có thể có một BOUNDED CONTEXT riêng biệt. Dù không có, việc tham chiếu trơn tru các ENTITY từ các gói khác của bạn vẫn có thể khó.
- Nó có thể gây ra phụ thuộc nền tảng, phụ thuộc phiên bản trình biên dịch, v.v.

</template>
</Parallel>

<Parallel>
<template #en>

Off-the-shelf subdomain solutions are worth investigating, but they are usually not worth the trouble. I've seen success stories in applications with very elaborate workflow requirements that used commercially available external workflow systems with API hooks. I've also seen success with an error-logging package that was deeply integrated into the application. Sometimes GENERIC SUBDOMAIN solutions are packaged in the form of frameworks, which implement a very abstract model that can be integrated with and specialized for your application. The more generic the subcomponent, and the more distilled its own model, the better the chance that it will be useful.

</template>
<template #vi>

Các giải pháp có sẵn cho miền phụ đáng được khảo sát, nhưng thường không đáng công. Tôi đã thấy những câu chuyện thành công trong các ứng dụng có yêu cầu quy trình làm việc rất phức tạp, dùng các hệ thống quy trình làm việc thương mại bên ngoài có API hook. Tôi cũng thấy thành công với một gói ghi nhật ký lỗi được tích hợp sâu vào ứng dụng. Đôi khi các giải pháp Generic Subdomain được đóng gói dưới dạng framework, triển khai một mô hình rất trừu tượng có thể tích hợp và chuyên biệt hóa cho ứng dụng của bạn. Thành phần con càng tổng quát, và mô hình của nó càng được chưng cất, thì khả năng nó hữu ích càng cao.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s4" en="Option 2: A Published Design or Model" vi="Lựa chọn 2: Thiết kế hoặc mô hình đã công bố" />

<BiHeading anchor="generic-subdomains-s5" en="Advantages" vi="Ưu điểm" />

<Parallel>
<template #en>

- More mature than a homegrown model and reflects many people's insights
- Instant, high-quality documentation

</template>
<template #vi>

- Hoàn thiện hơn mô hình tự tạo và phản ánh insight của nhiều người
- Tài liệu chất lượng cao, sẵn có ngay

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s6" en="Disadvantage" vi="Nhược điểm" />

<Parallel>
<template #en>

- May not quite fit your needs or may be overengineered for your needs

</template>
<template #vi>

- Có thể không hoàn toàn phù hợp với nhu cầu của bạn hoặc được thiết kế quá mức cho nhu cầu của bạn

</template>
</Parallel>

<Parallel>
<template #en>

Tom Lehrer (the comedic songwriter from the 1950s and 1960s) said the secret to success in mathematics was, "Plagiarize! Plagiarize. Let no one's work evade your eyes . . . . Only be sure always to call it please, research." Good advice in domain modeling, and especially when attacking a GENERIC SUBDOMAIN.

</template>
<template #vi>

Tom Lehrer (nhạc sĩ hài hước từ những năm 1950 và 1960) nói rằng bí quyết thành công trong toán học là: "Đạo văn! Đạo văn. Đừng để công trình của ai đó thoát khỏi mắt bạn... Chỉ cần đừng quên gọi nó là 'nghiên cứu'." Lời khuyên hay trong mô hình hóa miền, đặc biệt khi đối mặt với một Generic Subdomain.

</template>
</Parallel>

<Parallel>
<template #en>

This works best when there is a widely distributed model, such as the ones in Analysis Patterns (Fowler 1996). (See Chapter 11.)

</template>
<template #vi>

Cách này hiệu quả nhất khi có một mô hình được phân phối rộng rãi, chẳng hạn như những mô hình trong *Analysis Patterns* (Fowler 1996). (Xem Chương 11.)

</template>
</Parallel>

<Parallel>
<template #en>

When the field already has a highly formalized and rigorous model, use it. Accounting and physics are two examples that come to mind. Not only are these very robust and streamlined, but they are widely understood by people everywhere, reducing your present and future training burden. (See Chapter 10, on using established formalisms.)

</template>
<template #vi>

Khi lĩnh vực đã có một mô hình được hình thức hóa cao và nghiêm ngặt, hãy dùng nó. Kế toán và vật lý là hai ví dụ hiện ra trong đầu. Không chỉ rất vững chắc và tinh gọn, mà chúng còn được mọi người khắp nơi hiểu rộng rãi, giảm bớt gánh nặng đào tạo hiện tại và tương lai của bạn. (Xem Chương 10 về việc sử dụng các hình thức đã được thiết lập.)

</template>
</Parallel>

<Parallel>
<template #en>

Don't feel compelled to implement all aspects of a published model, if you can identify a simplified subset that is self-consistent and satisfies your needs. But in cases where there is a well-traveled and well-documented-or better yet, formalized-model available, it makes no sense to reinvent the wheel.

</template>
<template #vi>

Đừng cảm thấy bắt buộc phải triển khai tất cả các khía cạnh của một mô hình đã công bố, nếu bạn có thể xác định một tập con đơn giản hóa nhất quán nội tại và đáp ứng nhu cầu của bạn. Nhưng khi có một mô hình đã được kiểm chứng rộng rãi, được tài liệu hóa tốt—hay tốt hơn nữa, được hình thức hóa—thì không có lý do gì để phát minh lại bánh xe.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s7" en="Option 3: An Outsourced Implementation" vi="Lựa chọn 3: Thuê ngoài triển khai" />

<BiHeading anchor="generic-subdomains-s8" en="Advantages" vi="Ưu điểm" />

<Parallel>
<template #en>

- Keeps core team free to work on the CORE DOMAIN, where most knowledge is needed and accumulated.
- Allows more development to be done without permanently enlarging the team, but without dissipating knowledge of the CORE DOMAIN.

</template>
<template #vi>

- Giữ cho nhóm nòng cốt được rảnh tay làm việc trên Core Domain, nơi kiến thức được cần và tích lũy nhiều nhất.
- Cho phép thực hiện thêm nhiều công việc phát triển mà không cần mở rộng nhóm vĩnh viễn, và không làm phân tán kiến thức về Core Domain.

</template>
</Parallel>

<Parallel>
<template #en>

- Forces an interface-oriented design, and helps keep the subdomain generic, because the specification is being passed outside.

</template>
<template #vi>

- Buộc thiết kế hướng giao diện, và giúp giữ cho miền phụ tổng quát, vì đặc tả được chuyển ra bên ngoài.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s9" en="Disadvantages" vi="Nhược điểm" />

<Parallel>
<template #en>

- Still requires time from the core team, because the interface, coding standards, and any other important aspects need to be communicated.
- Incurs significant overhead of transferring ownership back inside, because code has to be understood. (Still, overhead is less than for specialized subdomains, because a generic model presumably requires no special background to understand.)
- Code quality can vary. This could be good or bad, depending on the relative caliber of the two teams.

</template>
<template #vi>

- Vẫn đòi hỏi thời gian từ nhóm nòng cốt, vì giao diện, tiêu chuẩn code và các khía cạnh quan trọng khác cần được truyền đạt.
- Phát sinh chi phí đáng kể khi chuyển giao quyền sở hữu lại vào trong, vì code cần được hiểu. (Dù vậy, chi phí vẫn thấp hơn so với các miền phụ chuyên biệt, vì một mô hình tổng quát được cho là không đòi hỏi nền tảng đặc biệt để hiểu.)
- Chất lượng code có thể dao động. Điều này có thể tốt hay xấu tùy thuộc vào năng lực tương đối của hai nhóm.

</template>
</Parallel>

<Parallel>
<template #en>

Automated tests can play an important role in outsourcing. The implementers should be required to provide unit tests for the code they deliver. A really powerful approach-one that helps ensure a degree of quality, clarifies the spec, and smooths reintegration-is to specify or even write automated acceptance tests for the outsourced components. Also, "outsourced implementation" can be an excellent combination with "published design or model."

</template>
<template #vi>

Kiểm thử tự động có thể đóng vai trò quan trọng trong việc thuê ngoài. Các bên triển khai nên được yêu cầu cung cấp unit test cho code họ bàn giao. Một cách tiếp cận thực sự hiệu quả—giúp đảm bảo một mức độ chất lượng, làm rõ đặc tả, và tạo điều kiện tái tích hợp suôn sẻ—là xác định hoặc thậm chí viết các bài kiểm thử chấp nhận tự động cho các thành phần thuê ngoài. Ngoài ra, "triển khai thuê ngoài" có thể là sự kết hợp xuất sắc với "thiết kế hoặc mô hình đã công bố."

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s10" en="Option 4: An In-House Implementation" vi="Lựa chọn 4: Triển khai nội bộ" />

<BiHeading anchor="generic-subdomains-s11" en="Advantages" vi="Ưu điểm" />

<Parallel>
<template #en>

- Easy integration.
- You get just what you want and nothing extra.
- Temporary contractors can be assigned.

</template>
<template #vi>

- Tích hợp dễ dàng.
- Bạn nhận được đúng những gì bạn muốn, không hơn không kém.
- Có thể giao cho nhà thầu tạm thời.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s12" en="Disadvantages" vi="Nhược điểm" />

<Parallel>
<template #en>

- Ongoing maintenance and training burden.
- It is easy to underestimate the time and cost of developing such packages.

</template>
<template #vi>

- Gánh nặng bảo trì và đào tạo liên tục.
- Rất dễ đánh giá thấp thời gian và chi phí phát triển các gói đó.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, this too combines well with "published design or model."

</template>
<template #vi>

Tất nhiên, cách này cũng kết hợp tốt với "thiết kế hoặc mô hình đã công bố."

</template>
</Parallel>

<Parallel>
<template #en>

GENERIC SUBDOMAINS are the place to try to apply outside design expertise, because they do not require deep understanding of your specialized CORE DOMAIN, and they do not present a major opportunity to learn that domain. Confidentiality is of less concern, because little proprietary information or business practice will be involved in such modules. A GENERIC SUBDOMAIN lessens the training burden for those not committed to deep knowledge of the domain.

</template>
<template #vi>

Generic Subdomain là nơi để thử áp dụng chuyên môn thiết kế bên ngoài, vì chúng không đòi hỏi hiểu sâu Core Domain chuyên biệt của bạn, và chúng không mang lại cơ hội lớn để học miền đó. Tính bảo mật ít đáng lo hơn, vì hầu như không có thông tin độc quyền hay thực tiễn nghiệp vụ nào liên quan trong các module đó. Một Generic Subdomain giảm bớt gánh nặng đào tạo cho những người không cam kết có kiến thức sâu về miền.

</template>
</Parallel>

<Parallel>
<template #en>

Over time, I believe our ideas of what constitutes the CORE model will narrow, and more and more generic models will be available as implemented frameworks, or at least as published models or analysis patterns. For now, we still have to develop most of these ourselves, but there is great value in partitioning them from the CORE DOMAIN model.

</template>
<template #vi>

Theo thời gian, tôi tin rằng quan niệm của chúng ta về những gì cấu thành mô hình CORE sẽ thu hẹp lại, và ngày càng nhiều mô hình tổng quát sẽ có sẵn dưới dạng framework đã triển khai, hoặc ít nhất là dưới dạng mô hình đã công bố hay các analysis pattern. Hiện tại, chúng ta vẫn phải tự phát triển phần lớn những thứ đó, nhưng có giá trị lớn trong việc tách chúng khỏi mô hình Core Domain.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s13" en="Example" vi="Ví dụ" />

<BiHeading anchor="generic-subdomains-s14" en="A Tale of Two Time Zones" vi="Câu chuyện của hai múi giờ" />

<Parallel>
<template #en>

Twice I've watched as the best developers on a project spent weeks of their time solving the problem of storing and converting times with time zones. While I'm always suspicious of such activities, sometimes it is necessary, and these two projects provide almost perfect contrast.

</template>
<template #vi>

Hai lần tôi chứng kiến các lập trình viên giỏi nhất trong một dự án bỏ ra nhiều tuần để giải quyết bài toán lưu trữ và chuyển đổi thời gian theo múi giờ. Mặc dù tôi luôn hoài nghi về những hoạt động như vậy, đôi khi nó là cần thiết, và hai dự án này cung cấp sự tương phản gần như hoàn hảo.

</template>
</Parallel>

<Parallel>
<template #en>

The first was an effort to design scheduling software for cargo shipping. To schedule international transports, it is critical to have accurate time calculations, and because all such schedules are tracked in local time, it is impossible to coordinate transports without conversions.

</template>
<template #vi>

Dự án đầu tiên là nỗ lực thiết kế phần mềm lập lịch cho vận chuyển hàng hóa. Để lập lịch cho các chuyến vận chuyển quốc tế, tính toán thời gian chính xác là điều kiện sống còn, và vì tất cả các lịch trình đó được theo dõi theo giờ địa phương, không thể điều phối các chuyến vận chuyển mà không có chuyển đổi múi giờ.

</template>
</Parallel>

<Parallel>
<template #en>

Having clearly established their need for this functionality, the team proceeded with development of the CORE DOMAIN and some early iterations of the application using the available time classes and some dummy data. As the application began to mature, it was clear that the existing time classes were not adequate, and that the problem was very intricate because of the variations between the many countries and the complexity of the International Date Line. With their requirements by now even clearer, they searched for an off-theshelf solution, but found none. They had no option but to build it themselves.

</template>
<template #vi>

Sau khi đã xác định rõ ràng nhu cầu về chức năng này, nhóm tiếp tục phát triển Core Domain và một số vòng lặp đầu của ứng dụng bằng cách dùng các lớp thời gian có sẵn và một số dữ liệu giả. Khi ứng dụng bắt đầu trưởng thành hơn, rõ ràng là các lớp thời gian hiện có không đủ, và bài toán rất phức tạp do sự khác biệt giữa nhiều quốc gia và độ phức tạp của Đường Đổi ngày Quốc tế. Với yêu cầu giờ đây đã rõ ràng hơn, họ tìm kiếm giải pháp có sẵn nhưng không tìm được. Họ không có lựa chọn nào khác ngoài việc tự xây dựng.

</template>
</Parallel>

<Parallel>
<template #en>

The task would require research and precision engineering, so the team leaders assigned one of their best programmers. But the task did not require any special knowledge of shipping and would not cultivate that knowledge, so they chose a programmer who was on the project on a temporary contract.

</template>
<template #vi>

Nhiệm vụ đòi hỏi nghiên cứu và kỹ thuật chính xác, vì vậy các trưởng nhóm đã chỉ định một trong những lập trình viên giỏi nhất. Nhưng nhiệm vụ không đòi hỏi bất kỳ kiến thức đặc biệt nào về vận chuyển và sẽ không tích lũy kiến thức đó, vì vậy họ chọn một lập trình viên đang tham gia dự án theo hợp đồng tạm thời.

</template>
</Parallel>

<Parallel>
<template #en>

This programmer did not start from scratch. He researched several existing implementations of time zones, most of which did not meet requirements, and decided to adapt the public-domain solution from BSD Unix, which had an elaborate database and an implementation in C. He reverse-engineered the logic and wrote an import routine for the database.

</template>
<template #vi>

Lập trình viên này không bắt đầu từ đầu. Anh ta nghiên cứu một số bản triển khai múi giờ hiện có, phần lớn không đáp ứng yêu cầu, và quyết định điều chỉnh giải pháp thuộc miền công cộng từ BSD Unix, có một cơ sở dữ liệu phức tạp và bản triển khai bằng C. Anh ta dịch ngược logic và viết routine nhập dữ liệu cho cơ sở dữ liệu.

</template>
</Parallel>

<Parallel>
<template #en>

The problem turned out to be even harder than expected (involving, for example, the import of databases of special cases), but the code got written and integrated with the CORE and the product was delivered.

</template>
<template #vi>

Bài toán hóa ra còn khó hơn dự kiến (bao gồm, ví dụ, việc nhập các cơ sở dữ liệu về các trường hợp đặc biệt), nhưng code đã được viết và tích hợp với CORE và sản phẩm đã được bàn giao.

</template>
</Parallel>

<Parallel>
<template #en>

Things went very differently on the other project. An insurance company was developing a new claims-processing system, and planned to capture the times of various events (time of car crash, time of hail storm, and so on). This data would be recorded in local time, so time zone functionality was needed.

</template>
<template #vi>

Mọi chuyện diễn ra rất khác ở dự án kia. Một công ty bảo hiểm đang phát triển hệ thống xử lý khiếu nại mới và có kế hoạch ghi lại thời gian của các sự kiện khác nhau (thời gian tai nạn xe hơi, thời gian mưa đá, v.v.). Dữ liệu này sẽ được ghi theo giờ địa phương, vì vậy cần có chức năng múi giờ.

</template>
</Parallel>

<Parallel>
<template #en>

When I arrived, they had assigned a junior, but very smart, developer to the task, although the exact requirements of the app were still in play and not even an initial iteration had been attempted. He had dutifully set out to build a time zone model a priori.

</template>
<template #vi>

Khi tôi đến, họ đã giao nhiệm vụ cho một lập trình viên mới vào nghề nhưng rất thông minh, mặc dù các yêu cầu chính xác của ứng dụng vẫn còn đang được thảo luận và chưa thực hiện ngay cả một vòng lặp ban đầu. Anh ta đã tận tụy bắt tay vào xây dựng mô hình múi giờ theo kiểu tiên nghiệm.

</template>
</Parallel>

<Parallel>
<template #en>

Not knowing what would be needed, it was assumed that it should be flexible enough to handle anything. The programmer assigned to the task needed help with such a difficult problem, so a senior developer was assigned to it also. They wrote complex code, but no specific application was using it, so it was never clear that the code worked correctly.

</template>
<template #vi>

Không biết cái gì sẽ cần đến, người ta giả định rằng nó phải đủ linh hoạt để xử lý mọi thứ. Lập trình viên được giao nhiệm vụ cần giúp đỡ với bài toán khó như vậy, vì vậy một lập trình viên cao cấp cũng được giao thêm vào. Họ viết code phức tạp, nhưng không có ứng dụng cụ thể nào đang dùng nó, nên không bao giờ rõ ràng rằng code hoạt động đúng.

</template>
</Parallel>

<Parallel>
<template #en>

The project ran aground for various reasons, and the time zone code was never used. But if it had been, simply storing local times tagged with the time zone might have been sufficient, even with no conversion, because this was primarily reference data and not the basis of computations. Even if conversion had turned out to be necessary, all the data was going to be gathered from North America, where time zone conversions are relatively simple.

</template>
<template #vi>

Dự án bị đình trệ vì nhiều lý do, và code múi giờ chưa bao giờ được dùng. Nhưng nếu nó được dùng, đơn giản là lưu trữ giờ địa phương được gắn thẻ múi giờ có thể đã đủ, thậm chí không cần chuyển đổi, vì đây chủ yếu là dữ liệu tham chiếu chứ không phải cơ sở tính toán. Ngay cả nếu việc chuyển đổi là cần thiết, tất cả dữ liệu đều sẽ được thu thập từ Bắc Mỹ, nơi chuyển đổi múi giờ tương đối đơn giản.

</template>
</Parallel>

<Parallel>
<template #en>

The main cost of this attention to the time zones was the neglect of the CORE DOMAIN model. If the same energy had been placed there, they might have produced a functioning prototype of their own application and a first cut at a working domain model. Furthermore, the developers involved, who were committed long-term to the project, should have been steeped in the insurance domain, building up critical knowledge within the team.

</template>
<template #vi>

Chi phí chính của việc tập trung vào múi giờ là sự bỏ bê mô hình Core Domain. Nếu cùng năng lượng đó được đặt vào đó, họ có thể đã tạo ra một prototype hoạt động được của ứng dụng của họ và bản phác thảo đầu tiên về mô hình miền đang hoạt động. Hơn nữa, những lập trình viên liên quan, những người đã cam kết lâu dài với dự án, đáng lẽ phải được ngâm mình trong miền bảo hiểm, xây dựng kiến thức quan trọng trong nhóm.

</template>
</Parallel>

<Parallel>
<template #en>

One thing both projects did right was to cleanly segregate the GENERIC time zone model from the CORE DOMAIN. A shippingspecific or insurance-specific model of time zones would have coupled the model to this generic supporting model, making the CORE harder to understand (because it would contain irrelevant detail about time zones). It would have made the time zone MODULE harder to maintain (because the maintainer would have to understand the CORE and its interrelationship with time zones).

</template>
<template #vi>

Một điều cả hai dự án đều làm đúng là tách rõ ràng mô hình múi giờ TỔNG QUÁT khỏi Core Domain. Một mô hình múi giờ dành riêng cho vận chuyển hay bảo hiểm sẽ gắn kết mô hình với mô hình hỗ trợ tổng quát này, khiến CORE khó hiểu hơn (vì nó sẽ chứa các chi tiết không liên quan về múi giờ). Nó cũng sẽ khiến MODULE múi giờ khó bảo trì hơn (vì người bảo trì sẽ phải hiểu CORE và mối quan hệ tương hỗ của nó với múi giờ).

</template>
</Parallel>

<Parallel>
<template #en>

| Shipping Project's Strategy                                                                                                                                                                                                                                                                                                       | Insurance Project's Strategy                                                                                                                                                                                                                                                                                                                                           |
|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Advantages •GENERIC model decoupled from CORE. •CORE model mature, so resources could be diverted without stunting it. •Knew exactly what they needed. •Critical support functionality for international scheduling. •Programmer on short-term contract used for GENERIC task. Disadvantage •Diverted top programmer from core. | Advantage •GENERIC model decoupled from CORE. Disadvantages •CORE model undeveloped, so attention to other issues continued this neglect. •Unknown requirements led to attempt at full generality, where simpler North America-specific conversion might have sufficed. •Long-term programmers were assigned who could have been repositories of domain knowledge. |

</template>
<template #vi>

| Chiến lược của dự án vận chuyển | Chiến lược của dự án bảo hiểm |
|---|---|
| **Ưu điểm** • Mô hình TỔNG QUÁT được tách khỏi CORE. • Mô hình CORE đã trưởng thành, nên có thể chuyển hướng nguồn lực mà không làm tê liệt nó. • Biết chính xác những gì cần. • Chức năng hỗ trợ quan trọng cho lập lịch quốc tế. • Lập trình viên hợp đồng ngắn hạn được dùng cho nhiệm vụ TỔNG QUÁT. **Nhược điểm** • Phải chuyển lập trình viên giỏi nhất khỏi core. | **Ưu điểm** • Mô hình TỔNG QUÁT được tách khỏi CORE. **Nhược điểm** • Mô hình CORE chưa được phát triển, nên sự chú ý vào các vấn đề khác tiếp tục sự bỏ bê này. • Yêu cầu chưa rõ dẫn đến nỗ lực xây dựng tính tổng quát hoàn toàn, trong khi việc chuyển đổi đơn giản hơn dành riêng cho Bắc Mỹ có thể đã đủ. • Các lập trình viên dài hạn được giao nhiệm vụ trong khi họ có thể đã trở thành kho tri thức miền. |

</template>
</Parallel>

<Parallel>
<template #en>

We technical people tend to enjoy definable problems like time zone conversion, and we can easily justify spending our time on them. But a disciplined look at priorities usually points to the CORE DOMAIN.

</template>
<template #vi>

Những người kỹ thuật như chúng ta có xu hướng thích những bài toán có thể định nghĩa được như chuyển đổi múi giờ, và chúng ta có thể dễ dàng biện minh cho việc dành thời gian cho chúng. Nhưng khi nhìn vào các ưu tiên một cách kỷ luật, thường chỉ thấy Core Domain.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s15" en="Generic Doesn't Mean Reusable" vi="Tổng quát không có nghĩa là có thể tái sử dụng" />

<Parallel>
<template #en>

Note that while I have emphasized the generic quality of these subdomains, I have not mentioned the reusability of code. Off-the-shelf solutions may or may not make sense for a particular situation, but assuming that you are implementing the code yourself, in-house or outsourced, you should specifically not concern yourself with the reusability of that code. This would go against the basic motivation of distillation: that you should be applying as much of your effort to the CORE DOMAIN as possible and investing in supporting GENERIC SUBDOMAINS only as necessary.

</template>
<template #vi>

Lưu ý rằng trong khi tôi đã nhấn mạnh tính chất tổng quát của các miền phụ này, tôi không đề cập đến khả năng tái sử dụng của code. Các giải pháp có sẵn có thể hoặc không phù hợp với một tình huống cụ thể, nhưng giả sử bạn đang tự triển khai code, nội bộ hay thuê ngoài, bạn cụ thể không nên lo lắng về khả năng tái sử dụng của code đó. Điều này đi ngược lại động lực cơ bản của chưng cất: rằng bạn nên áp dụng nhiều công sức nhất có thể vào Core Domain và chỉ đầu tư vào các Generic Subdomain hỗ trợ khi cần thiết.

</template>
</Parallel>

<Parallel>
<template #en>

Reuse does happen, but not always code reuse. The model reuse is often a better level of reuse, as when you use a published design or model. And if you have to create your own model, it may well be valuable in a later related project. But while the concept of such a model may be applicable to many situations, you do not have to develop the model in its full generality. You can model and implement only the part you need for your business.

</template>
<template #vi>

Tái sử dụng vẫn xảy ra, nhưng không phải lúc nào cũng là tái sử dụng code. Tái sử dụng mô hình thường là mức tái sử dụng tốt hơn, như khi bạn sử dụng thiết kế hoặc mô hình đã công bố. Và nếu bạn phải tạo mô hình của riêng mình, nó có thể có giá trị trong một dự án liên quan sau này. Nhưng trong khi khái niệm của mô hình đó có thể áp dụng cho nhiều tình huống, bạn không phải phát triển mô hình trong toàn bộ tính tổng quát của nó. Bạn chỉ cần mô hình hóa và triển khai phần bạn cần cho nghiệp vụ của mình.

</template>
</Parallel>

<Parallel>
<template #en>

Though you should seldom design for reusability, you must be strict about keeping within the generic concept. Introducing industryspecific model elements will have two costs. First, it will impede future development. Although you need only a small part of the subdomain model now, your needs will grow. By introducing anything to the design that is not part of the concept, you make it much more difficult to expand the system cleanly without completely rebuilding the older part and redesigning the other modules that use it.

</template>
<template #vi>

Mặc dù bạn hiếm khi nên thiết kế để tái sử dụng, bạn phải nghiêm ngặt trong việc giữ trong phạm vi khái niệm tổng quát. Đưa vào các yếu tố mô hình dành riêng cho ngành sẽ có hai chi phí. Thứ nhất, nó sẽ cản trở sự phát triển trong tương lai. Mặc dù bạn chỉ cần một phần nhỏ của mô hình miền phụ hiện nay, nhu cầu của bạn sẽ tăng lên. Bằng cách đưa vào thiết kế bất cứ điều gì không phải là một phần của khái niệm, bạn làm cho việc mở rộng hệ thống một cách gọn gàng khó hơn nhiều mà không cần phải xây dựng lại hoàn toàn phần cũ hơn và thiết kế lại các module khác sử dụng nó.

</template>
</Parallel>

<Parallel>
<template #en>

The second, and more important, reason is that those industryspecific concepts belong either in the CORE DOMAIN or in their own, more specialized, subdomains, and those specialized models are even more valuable than the generic ones.

</template>
<template #vi>

Lý do thứ hai, và quan trọng hơn, là những khái niệm dành riêng cho ngành đó thuộc về Core Domain hoặc thuộc về các miền phụ chuyên biệt hơn của chính chúng, và những mô hình chuyên biệt đó còn có giá trị hơn cả những mô hình tổng quát.

</template>
</Parallel>

<BiHeading anchor="generic-subdomains-s16" en="Project Risk Management" vi="Quản lý rủi ro dự án" />

<Parallel>
<template #en>

Agile processes typically call for managing risk by tackling the riskiest tasks early. XP specifically calls for getting an end-to-end system up and running immediately. This initial system often proves a technical architecture, and it is tempting to build a peripheral system that handles some supporting GENERIC SUBDOMAIN because these are usually easier to analyze. But be careful; this can defeat the purpose of risk management.

</template>
<template #vi>

Các quy trình Agile thường kêu gọi quản lý rủi ro bằng cách giải quyết các nhiệm vụ rủi ro nhất sớm nhất. XP cụ thể kêu gọi đưa một hệ thống end-to-end lên và chạy ngay lập tức. Hệ thống ban đầu này thường chứng minh một kiến trúc kỹ thuật, và thật hấp dẫn khi xây dựng một hệ thống ngoại vi xử lý một số Generic Subdomain hỗ trợ vì chúng thường dễ phân tích hơn. Nhưng hãy cẩn thận; điều này có thể phá vỡ mục đích quản lý rủi ro.

</template>
</Parallel>

<Parallel>
<template #en>

Projects face risk from both sides, with some projects having greater technical risks and others greater domain modeling risks. The end-to-end system mitigates risk only to the extent that it is an embryonic version of the challenging parts of the actual system. It is easy to underestimate the domain modeling risk. It can take the form of unforeseen complexity, inadequate access to business experts, or gaps in key skills of the developers.

</template>
<template #vi>

Các dự án đối mặt với rủi ro từ cả hai phía, với một số dự án có rủi ro kỹ thuật lớn hơn và những dự án khác có rủi ro mô hình hóa miền lớn hơn. Hệ thống end-to-end giảm thiểu rủi ro chỉ trong chừng mực nó là phiên bản phôi thai của các phần đầy thách thức của hệ thống thực tế. Rất dễ đánh giá thấp rủi ro mô hình hóa miền. Nó có thể có dạng phức tạp không lường trước, tiếp cận không đủ với các chuyên gia nghiệp vụ, hoặc thiếu hụt các kỹ năng chính của lập trình viên.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore, except when the team has proven skills and the domain is very familiar, the first-cut system should be based on some part of the CORE DOMAIN, however simple.

</template>
<template #vi>

Do đó, trừ khi nhóm đã có kỹ năng được chứng minh và miền rất quen thuộc, hệ thống phác thảo đầu tiên nên dựa trên một phần nào đó của Core Domain, dù đơn giản đến mức nào.

</template>
</Parallel>

<Parallel>
<template #en>

The same principle applies to any process that tries to push highrisk tasks forward: the CORE DOMAIN is high risk because it is often unexpectedly difficult and because without it, the project cannot succeed.

</template>
<template #vi>

Nguyên tắc tương tự áp dụng cho bất kỳ quy trình nào cố gắng đẩy các nhiệm vụ rủi ro cao lên phía trước: Core Domain có rủi ro cao vì nó thường khó hơn dự kiến và vì không có nó, dự án không thể thành công.

</template>
</Parallel>

<Parallel>
<template #en>

Most of the distillation patterns in this chapter show how to change the model and code to distill the CORE DOMAIN. However, the next two patterns, DOMAIN VISION STATEMENT and HIGHLIGHTED CORE, show how the use of supplemental documents can, with a very minor investment, improve communication and awareness of the CORE and focus development effort . . . .

</template>
<template #vi>

Phần lớn các pattern chưng cất trong chương này chỉ ra cách thay đổi mô hình và code để chưng cất Core Domain. Tuy nhiên, hai pattern tiếp theo, Domain Vision Statement và Highlighted Core, cho thấy cách sử dụng các tài liệu bổ sung có thể, với đầu tư rất nhỏ, cải thiện giao tiếp và nhận thức về CORE cũng như tập trung nỗ lực phát triển . . .

</template>
</Parallel>
