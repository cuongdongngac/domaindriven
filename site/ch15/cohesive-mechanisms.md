---
title: "COHESIVE MECHANISMS"
description: "Cơ chế gắn kết (cohesive mechanism)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Làm nổi bật phần Core</span><span class=\"nav-en\">HIGHLIGHTED CORE</span></span>"
  link: "/ch15/highlighted-core"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Segregated Core — tách lõi</span><span class=\"nav-en\">SEGREGATED CORE</span></span>"
  link: "/ch15/segregated-core"
---

<BiHeading anchor="cohesive-mechanisms" en="COHESIVE MECHANISMS" vi="Cơ chế gắn kết (cohesive mechanism)" />

<Parallel>
<template #en>

Encapsulating mechanisms is a standard principle of object-oriented design. Hiding complex algorithms in methods with intentionrevealing names separates the "what" from the "how." This technique makes a design simpler to understand and use. Yet it runs into natural limits.

</template>
<template #vi>

Đóng gói cơ chế là nguyên tắc chuẩn của thiết kế hướng đối tượng. Giấu thuật toán phức tạp trong method mang tên bộc lộ ý đồ tách "cái gì" khỏi "cách làm". Kỹ thuật này làm thiết kế dễ hiểu và dễ dùng hơn. Nhưng nó vấp giới hạn tự nhiên.

</template>
</Parallel>

<Parallel>
<template #en>

Computations sometimes reach a level of complexity that begins to bloat the design. The conceptual "what" is swamped by the mechanistic "how." A large number of methods that provide algorithms for resolving the problem obscure the methods that express the problem.

</template>
<template #vi>

Đôi khi các phép tính chạm tới mức độ phức tạp bắt đầu làm phình thiết kế. "Cái gì" khái niệm bị nhấn chìm bởi "cách làm" máy móc. Một số lớn method cung cấp thuật toán giải bài toán làm che khuất những method diễn đạt chính bài toán.

</template>
</Parallel>

<Parallel>
<template #en>

This proliferation of procedures is a symptom of a problem in the model. Refactoring toward deeper insight can yield a model and design whose elements are better suited to solving the problem. The first solution to seek is a model that makes the computation mechanism simple. But now and then the insight emerges that some part of the mechanism is itself conceptually coherent. This conceptual computation will probably not include all of the messy computations you need. We are not talking about some kind of catch-all "calculator." But extracting the coherent part should make the remaining mechanism easier to understand.

</template>
<template #vi>

Sự sinh sôi thủ tục này là triệu chứng của một vấn đề trong model. Tái cấu trúc hướng tới hiểu biết sâu có thể cho một model và thiết kế có các phần tử phù hợp hơn để giải bài toán. Giải pháp đầu tiên nên tìm là một model làm cơ chế tính toán trở nên đơn giản. Nhưng thỉnh thoảng nổi lên nhận định rằng một phần của cơ chế tự nó đã mạch lạc về khái niệm. Phép tính khái niệm ấy nhiều khả năng không chứa hết các phép tính lộn xộn bạn cần. Ta không nói tới thứ "máy tính" ôm trọn mọi việc. Nhưng việc trích phần mạch lạc ra nên làm phần cơ chế còn lại dễ hiểu hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vậy nên:

</template>
</Parallel>

<Parallel>
<template #en>

Partition a conceptually COHESIVE MECHANISM into a separate lightweight framework. Particularly watch for formalisms or welldocumented categories of algorithms. Expose the capabilities of the framework with an INTENTION-REVEALING INTERFACE. Now the other elements of the domain can focus on expressing the problem ("what"), delegating the intricacies of the solution ("how") to the framework.

</template>
<template #vi>

Phân vùng một COHESIVE MECHANISM mạch lạc về khái niệm vào một framework nhẹ riêng. Đặc biệt để ý tới các hình thức toán học hoặc các hạng mục thuật toán đã được ghi chép kỹ. Phơi năng lực của framework bằng một INTENTION-REVEALING INTERFACE. Giờ các phần tử khác của domain tập trung diễn đạt bài toán ("cái gì"), ủy quyền sự rắc rối của nghiệm ("cách làm") cho framework.

</template>
</Parallel>

<Parallel>
<template #en>

These separated mechanisms are then placed in their supporting roles, leaving a smaller, more expressive CORE DOMAIN that uses the mechanism through the interface in a more declarative style.

</template>
<template #vi>

Các cơ chế tách riêng ấy rồi đóng vai trò hỗ trợ, để lại một CORE DOMAIN nhỏ hơn, diễn đạt hơn, dùng cơ chế qua interface theo phong cách khai báo hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Recognizing a standard algorithm or formalism moves some of the complexity of the design into a studied set of concepts. With such a guide, we can implement a solution with confidence and little trial and error. We can count on other developers knowing about it or at least being able to look it up. This is similar to the benefits of a published GENERIC SUBDOMAIN model, but a documented algorithm or formal computation may be found more often because this level of computer science has been studied more. Still, more often than not you will have to create something new. Make it narrowly focused on the computation and avoid mixing in the expressive domain model. There is a separation of responsibilities: The model of the CORE DOMAIN or a GENERIC SUBDOMAIN formulates a fact, rule, or problem. A COHESIVE MECHANISM resolves the rule or completes the computation as specified by the model.

</template>
<template #vi>

Nhận ra một thuật toán hay hình thức chuẩn chuyển một phần độ phức tạp của thiết kế vào một tập khái niệm đã được nghiên cứu. Có hướng dẫn như thế, ta cài đặt nghiệm một cách tự tin và ít thử sai. Ta có thể trông cậy vào việc developer khác biết nó hoặc ít nhất tra được. Điều này giống lợi ích của một model GENERIC SUBDOMAIN công bố sẵn, nhưng một thuật toán hay phép tính hình thức được ghi chép nhiều khả năng được tìm thấy hơn, vì tầng khoa học máy tính này đã được nghiên cứu nhiều hơn. Dù vậy, phần nhiều lúc bạn vẫn phải tự tạo cái mới. Hãy làm nó tập trung hẹp vào phép tính và tránh trộn vào model domain giàu diễn đạt. Có sự phân chia trách nhiệm: model của CORE DOMAIN hay của một GENERIC SUBDOMAIN phát biểu một sự thật, quy tắc, hoặc bài toán. Một COHESIVE MECHANISM giải quy tắc ấy hoặc hoàn tất phép tính theo model đặc tả.

</template>
</Parallel>

<BiHeading anchor="cohesive-mechanisms-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="cohesive-mechanisms-s2" en="A Mechanism in an Organization Chart" vi="Một cơ chế trong sơ đồ tổ chức" />

<Parallel>
<template #en>

I went through this process on a project that needed a fairly elaborate model of an organization chart. This model represented the fact that one person worked for another, and in which branches of the organization, and it provided an interface by which relevant questions might be asked and answered. Because most of these questions were along the lines of "Who, in this chain of command, has authority to approve this?" or "Who, in this department, is capable of handling an issue like this?" the team realized that most of the complexity involved traversing specific branches of the organizational tree, searching for specific people or relationships. This is exactly the kind of problem solved by the well-developed formalism of a graph, a set of nodes connected by arcs (called edges) and the rules and algorithms needed to traverse the graph.

</template>
<template #vi>

Tôi đã đi qua đúng quá trình này trong một dự án cần một model khá cầu kỳ của sơ đồ tổ chức. Model này thể hiện việc một người làm việc cho một người khác, ở những nhánh nào của tổ chức, và cung cấp một interface để các câu hỏi liên quan được hỏi và trả lời. Vì phần lớn các câu hỏi theo kiểu "Ai, trong chuỗi quyền hạn này, có thẩm quyền duyệt cái này?" hay "Ai, trong phòng ban này, có khả năng xử lý một vấn đề kiểu này?", nhóm nhận ra phần lớn độ phức tạp liên quan tới việc duyệt qua các nhánh cụ thể của cây tổ chức, tìm những người hay quan hệ cụ thể. Đây đúng là loại bài toán được giải bởi hình thức rất phát triển: đồ thị — một tập node nối nhau bằng cung (gọi là edge) cùng các quy tắc và thuật toán cần để duyệt đồ thị.

</template>
</Parallel>

<Parallel>
<template #en>

A subcontractor implemented a graph traversal framework as a COHESIVE MECHANISM. This framework used standard graph terminology and algorithms familiar to most computer scientists and abundantly documented in textbooks. By no means did he implement a fully general graph. It was a subset of that conceptual framework that covered the features needed for our organization model. And with an INTENTION-REVEALING INTERFACE, the means by which the answers are obtained are not a primary concern.

</template>
<template #vi>

Một nhà thầu phụ đã cài một framework duyệt đồ thị như một COHESIVE MECHANISM. Framework này dùng thuật ngữ và thuật toán đồ thị chuẩn, quen thuộc với phần lớn nhà khoa học máy tính và được ghi chép dồi dào trong giáo trình. Ông ta tuyệt nhiên không cài một đồ thị tổng quát đầy đủ. Đó là một tập con của khung khái niệm ấy, phủ đúng các đặc điểm cần cho model tổ chức của ta. Và với một INTENTION-REVEALING INTERFACE, cách thức câu trả lời có được không còn là mối bận tâm chính.

</template>
</Parallel>

<Parallel>
<template #en>

Now the organization model could simply state, using standard graph terminology, that each person is a node, and that each relationship between people is an edge (arc) connecting those nodes. After that, presumably, mechanisms within the graph framework could find the relationship between any two people.

</template>
<template #vi>

Giờ model tổ chức có thể đơn giản phát biểu, bằng thuật ngữ đồ thị chuẩn, rằng mỗi người là một node, và mỗi quan hệ giữa người với người là một edge (cung) nối các node ấy. Sau đó, dĩ nhiên, các cơ chế bên trong framework đồ thị có thể tìm ra quan hệ giữa bất kỳ hai người nào.

</template>
</Parallel>

<Parallel>
<template #en>

If this mechanism had been incorporated into the domain model, it would have cost us in two ways. The model would have been coupled to a particular method of solving the problem, limiting future options. More important, the model of an organization would have been greatly complicated and muddied. Keeping mechanism and model separate allowed a declarative style of describing organizations that was much clearer. And the intricate code for graph manipulation was isolated in a purely mechanistic framework, based on proven algorithms, that could be maintained and unit-tested in isolation.

</template>
<template #vi>

Nếu cơ chế này bị nhập thẳng vào model domain, nó sẽ khiến ta trả giá theo hai cách. Model sẽ bị ghép vào một cách giải cụ thể của bài toán, giới hạn lựa chọn tương lai. Quan trọng hơn, model của tổ chức sẽ bị phức tạp và đục đi nhiều. Giữ cơ chế và model tách rời cho phép một phong cách khai báo mô tả tổ chức, sáng rõ hơn nhiều. Và code rắc rối cho thao túng đồ thị bị cô lập trong một framework thuần máy móc, dựa trên thuật toán đã kiểm chứng, có thể được bảo trì và unit-test riêng.

</template>
</Parallel>

<Parallel>
<template #en>

Another example of a COHESIVE MECHANISM would be a framework for constructing SPECIFICATION objects and supporting the basic comparison and combination operations expected of them. By employing such a framework, the CORE DOMAIN and GENERIC SUBDOMAINS can declare their SPECIFICATIONS in the clear, easily understood language described in that pattern (see Chapter 10). The intricate operations involved in carrying out the comparisons and combinations can be left to the framework.

</template>
<template #vi>

Một ví dụ khác về COHESIVE MECHANISM là một framework dựng các object SPECIFICATION và hỗ trợ các phép so sánh, tổ hợp cơ bản người ta kỳ vọng ở chúng. Dùng một framework như vậy, CORE DOMAIN và các GENERIC SUBDOMAIN có thể khai báo các SPECIFICATION của mình bằng ngôn ngữ trong veo, dễ hiểu đã được mô tả trong pattern đó (xem Chương 10). Các thao tác rắc rối để thực hiện so sánh và tổ hợp có thể giao trọn cho framework.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch15/misc-081.png" alt="illustration" />

<BiHeading anchor="cohesive-mechanisms-s3" en="GENERIC SUBDOMAIN Versus COHESIVE MECHANISM" vi="GENERIC SUBDOMAIN đối chiếu COHESIVE MECHANISM" />

<Parallel>
<template #en>

Both GENERIC SUBDOMAINS and COHESIVE MECHANISMS are motivated by the same desire to unburden the CORE DOMAIN. The difference is the nature of the responsibility taken on. A GENERIC SUBDOMAIN is based on an expressive model that represents some aspect of how the team views the domain. In this it is no different than the CORE DOMAIN, just less central, less important, less specialized. A COHESIVE MECHANISM does not represent the domain; it solves some sticky computational problem posed by the expressive models.

</template>
<template #vi>

Cả GENERIC SUBDOMAIN lẫn COHESIVE MECHANISM đều khởi nguồn từ cùng mong muốn gỡ gánh nặng khỏi CORE DOMAIN. Khác biệt nằm ở bản chất trách nhiệm nhận về. Một GENERIC SUBDOMAIN dựa trên một model diễn đạt, thể hiện một khía cạnh trong cách nhóm nhìn domain. Ở điểm này nó chẳng khác CORE DOMAIN, chỉ kém trung tâm, kém quan trọng, kém chuyên biệt. Một COHESIVE MECHANISM không đại diện cho domain; nó giải một bài toán tính toán dai dẳng do các model diễn đạt đặt ra.

</template>
</Parallel>

<Parallel>
<template #en>

A model proposes; a COHESIVE MECHANISM disposes.

</template>
<template #vi>

Model đề xuất; COHESIVE MECHANISM thi hành.

</template>
</Parallel>

<Parallel>
<template #en>

In practice, unless you recognize a formalized, published computation, this distinction is usually not pure, at least not at first. In successive refactoring it could either be distilled into a purer mechanism or be transformed into a GENERIC SUBDOMAIN with some previously unrecognized model concepts that would make the mechanism simple.

</template>
<template #vi>

Trên thực tế, trừ khi bạn nhận diện được một phép tính đã hình thức hóa và công bố, ranh giới này thường không thuần khiết, ít nhất là lúc đầu. Qua các lần tái cấu trúc liên tiếp, nó có thể được chưng cất thành một cơ chế thuần hơn, hoặc biến thành một GENERIC SUBDOMAIN kèm vài khái niệm model trước đó chưa được nhận ra — vốn sẽ làm cơ chế trở nên đơn giản.

</template>
</Parallel>

<BiHeading anchor="cohesive-mechanisms-s4" en="When a MECHANISM Is Part of the CORE DOMAIN" vi="Khi một MECHANISM thuộc về CORE DOMAIN" />

<Parallel>
<template #en>

You almost always want to remove MECHANISMS from the CORE DOMAIN. The one exception is when a MECHANISM is itself proprietary and a key part of the value of the software. This is sometimes the case with highly specialized algorithms. For example, if one of the distinguishing features of a shipping logistics application were a particularly effective algorithm for working out schedules, that MECHANISM could be considered part of the conceptual CORE. I once worked on a project at an investment bank in which highly proprietary algorithms for rating risk were definitely in the CORE DOMAIN. (In fact, they were held so closely that even most of the CORE developers were not allowed to see them.) Of course, these algorithms are probably a particular implementation of a set of rules that really predict risk. Deeper analysis might lead to a deeper model that would allow those rules to be explicit, with an encapsulated solving mechanism.

</template>
<template #vi>

Gần như lúc nào bạn cũng muốn đưa các MECHANISM ra khỏi CORE DOMAIN. Ngoại lệ duy nhất: khi chính MECHANISM là tài sản độc quyền và là phần then chốt trong giá trị của phần mềm. Đôi khi đó là trường hợp các thuật toán chuyên biệt rất cao. Chẳng hạn, nếu một tính năng phân biệt của ứng dụng logistics vận tải là một thuật toán xếp lịch đặc biệt hiệu quả, MECHANISM ấy có thể được coi là phần của CORE khái niệm. Tôi từng làm trong một dự án ở ngân hàng đầu tư, nơi các thuật toán chấm điểm rủi ro rất độc quyền chắc chắn thuộc CORE DOMAIN. (Thực tế chúng được giữ kín tới mức phần lớn chính các developer CORE cũng không được phép xem.) Dĩ nhiên, các thuật toán này nhiều khả năng là một cài đặt cụ thể của một tập quy tắc thật sự dự đoán rủi ro. Phân tích sâu hơn có thể dẫn tới một model sâu hơn, cho phép các quy tắc ấy trở nên tường minh, cùng một cơ chế giải được đóng gói.

</template>
</Parallel>

<Parallel>
<template #en>

But that would be another incremental improvement in the design, for another day. The decision as to whether to go that next step would be based on a cost-benefit analysis: How difficult would it be to work out that new design? How difficult is the current design to understand and modify? How much easier would it be with a more advanced design, for the type of people who would be expected to do the work? And of course, does anyone have any idea what form the new model might take?

</template>
<template #vi>

Nhưng đó sẽ là một cải thiện gia tăng khác của thiết kế, dành cho một ngày khác. Quyết định có đi bước tiếp đó hay không sẽ dựa trên phân tích chi phí-lợi ích: Thiết kế mới khó ra sao? Thiết kế hiện tại khó hiểu và khó sửa đến mức nào? Với loại người được kỳ vọng làm công việc đó, một thiết kế cao cấp hơn sẽ dễ hơn bao nhiêu? Và dĩ nhiên, có ai manh nha hình dung model mới sẽ có dạng gì chưa?

</template>
</Parallel>

<BiHeading anchor="cohesive-mechanisms-s5" en="Example" vi="Ví dụ" />

<BiHeading anchor="cohesive-mechanisms-s6" en="Full Circle: Organization Chart Reabsorbs Its MECHANISM" vi="Vòng tròn khép kín: sơ đồ tổ chức tái hấp thụ MECHANISM" />

<Parallel>
<template #en>

Actually, a year after we completed the organization model in the previous example, other developers redesigned it to eliminate the separation of the graph framework. They felt the increased object count and the complication of separating the MECHANISM into a separate package were not warranted. Instead, they added node behavior to the parent class of the organizational ENTITIES. Still, they retained the declarative public interface of the organization model. They even kept the MECHANISM encapsulated, within the organizational ENTITIES.

</template>
<template #vi>

Thực tế, một năm sau khi chúng tôi hoàn tất model tổ chức trong ví dụ trước, các developer khác đã thiết kế lại nó để loại bỏ sự tách riêng của framework đồ thị. Họ thấy số object tăng thêm và sự rắc rối khi tách MECHANISM vào một package riêng là không xứng đáng. Thay vào đó, họ thêm hành vi node vào class cha của các ENTITY tổ chức. Dù vậy, họ vẫn giữ interface công khai mang phong cách khai báo của model tổ chức. Họ thậm chí giữ MECHANISM được đóng gói, bên trong các ENTITY tổ chức.

</template>
</Parallel>

<Parallel>
<template #en>

These full circles are common, but they do not return to their starting point. The end result is usually a deeper model that more clearly differentiates facts, goals, and MECHANISMS. Pragmatic refactoring retains the important virtues of the intermediate stages while shedding the unneeded complications.

</template>
<template #vi>

Những vòng tròn khép kín như vậy là phổ biến, nhưng chúng không quay về đúng điểm xuất phát. Kết quả cuối thường là một model sâu hơn, phân biệt rõ hơn giữa sự thật, mục tiêu, và MECHANISM. Tái cấu trúc thực dụng giữ lại các đức tính quan trọng của những giai đoạn trung gian, mà vứt bỏ các complications không cần.

</template>
</Parallel>

<BiHeading anchor="cohesive-mechanisms-s7" en="Distilling to a Declarative Style" vi="Chưng cất về phong cách khai báo" />

<Parallel>
<template #en>

Declarative design and "declarative style" is a topic of Chapter 10, but that design style deserves special mention in this chapter on strategic distillation. The value of distillation is being able to see what you are doing: cutting to the essence without being distracted by irrelevant detail. Important parts of the CORE DOMAIN may be able to follow a declarative style, when the supporting design provides an economical language for expressing the concepts and rules of the CORE while encapsulating the means of computing or enforcing them.

</template>
<template #vi>

Thiết kế khai báo và "phong cách khai báo" là đề mục của Chương 10, nhưng phong cách thiết kế ấy xứng đáng được nhắc riêng trong chương chưng cất chiến lược này. Giá trị của chưng cất là thấy được mình đang làm gì: cắt thẳng tới bản chất mà không bị chi tiết thừa làm xao nhãng. Những phần quan trọng của CORE DOMAIN có thể theo phong cách khai báo, khi thiết kế hỗ trợ cung cấp một ngôn ngữ kinh tế để diễn đạt các khái niệm và quy tắc của CORE, trong khi đóng gói cách tính toán hay cưỡng chế chúng.

</template>
</Parallel>

<Parallel>
<template #en>

COHESIVE MECHANISMS are by far most useful when they provide access through an INTENTION-REVEALING INTERFACE, with conceptually coherent ASSERTIONS and SIDE-EFFECT-FREE FUNCTIONS. MECHANISMS and supple designs allow the CORE DOMAIN to make meaningful statements rather than calling obscure functions. But an exceptional payoff comes when part of the CORE DOMAIN itself breaks through to a deep model and starts to function as a language that can express the most important application scenarios flexibly and concisely.

</template>
<template #vi>

COHESIVE MECHANISM hữu dụng nhất khi chúng cung cấp lối truy cập qua một INTENTION-REVEALING INTERFACE, cùng các ASSERTION và SIDE-EFFECT-FREE FUNCTION mạch lạc về khái niệm. MECHANISM và thiết kế mềm dẻo cho phép CORE DOMAIN phát biểu những điều có nghĩa thay vì gọi các hàm mù mờ. Nhưng một khoản thu đặc biệt đến khi chính một phần CORE DOMAIN đột phá tới một model sâu và bắt đầu vận hành như một ngôn ngữ, có thể diễn đạt các kịch bản ứng dụng quan trọng nhất một cách linh hoạt và cô đọng.

</template>
</Parallel>

<Parallel>
<template #en>

A deep model often comes with a corresponding supple design. When a supple design reaches maturity, it provides an easily understood set of elements that can be combined unambiguously to accomplish complex tasks or express complex information, just as words are combined into sentences. At that point, client code takes on a declarative style and can be much more distilled.

</template>
<template #vi>

Một model sâu thường đến kèm một thiết kế mềm dẻo tương ứng. Khi một thiết kế mềm dẻo đạt độ chín muồi, nó cung cấp một tập phần tử dễ hiểu, có thể được tổ hợp không mơ hồ để hoàn tất nhiệm vụ phức tạp hay diễn đạt thông tin phức tạp — y như chữ được ghép thành câu. Đến lúc đó, code client mang phong cách khai báo và có thể được chưng cất hơn nhiều.

</template>
</Parallel>

<Parallel>
<template #en>

Factoring out GENERIC SUBDOMAINS reduces clutter, and COHESIVE MECHANISMS serve to encapsulate complex operations. This leaves behind a more focused model, with fewer distractions that add no particular value to the way users conduct their activities. But you are unlikely ever to find good homes for everything in the domain model that is not CORE. The SEGREGATED CORE takes a direct approach to structurally marking off the CORE DOMAIN. . . .

</template>
<template #vi>

Tách các GENERIC SUBDOMAIN giảm bớt sự rối, và các COHESIVE MECHANISM phục vụ việc đóng gói thao tác phức tạp. Phần để lại là một model tập trung hơn, với ít sự xao nhãng không cộng thêm giá trị gì cho cách người dùng tiến hành hoạt động của họ. Nhưng bạn khó có khi tìm được chỗ tốt cho mọi thứ trong domain model không thuộc CORE. SEGREGATED CORE lấy cách trực diện để đánh dấu cấu trúc CORE DOMAIN ra riêng. . . .

</template>
</Parallel>

