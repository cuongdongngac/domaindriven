---
title: "Glossary"
description: "Bảng thuật ngữ (Glossary)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cách sử dụng pattern trong sách này</span><span class=\"nav-en\">The Use of Patterns in This Book</span></span>"
  link: "/ch18/the-use-of-patterns-in-this-book"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tài liệu tham khảo (References)</span><span class=\"nav-en\">References</span></span>"
  link: "/ch18/references"
---

<BiHeading anchor="glossary" en="Glossary" vi="Bảng thuật ngữ (Glossary)" />

<Parallel>
<template #en>

Here are brief definitions of selected terms, pattern names, and other concepts used in the book.

</template>
<template #vi>

Dưới đây là định nghĩa ngắn của một số thuật ngữ, tên pattern và khái niệm khác được dùng trong sách.

</template>
</Parallel>

<Parallel>
<template #en>

- AGGREGATE A cluster of associated objects that are treated as a unit for the purpose of data changes. External references are restricted to one member of the AGGREGATE, designated as the root. A set of consistency rules applies within the AGGREGATE'S boundaries.
- analysis pattern A group of concepts that represents a common construction in business modeling. It may be relevant to only one domain or may span many domains (Fowler 1997, p. 8).
- ASSERTION A statement of the correct state of a program at some point, independent of how it does it. Typically, an ASSERTION specifies the result of an operation or an invariant of a design element.
- BOUNDED CONTEXT The delimited applicability of a particular model. BOUNDING CONTEXTS gives team members a clear and shared understanding of what has to be consistent and what can develop independently.
- client A program element that is calling the element under design, using its capabilities.
- cohesion Logical agreement and dependence.
- command (a.k.a. modifier) An operation that effects some change to the system (for example, setting a variable). An operation that intentionally creates a side effect.
- CONCEPTUAL CONTOUR An underlying consistency of the domain itself, which, if reflected in a model, can help the design accommodate change more naturally.
- context The setting in which a word or statement appears that determines its meaning. See BOUNDED CONTEXT.

</template>
<template #vi>

- AGGREGATE Một cụm các object liên kết với nhau, được xử lý như một đơn vị cho mục đích thay đổi dữ liệu. Các tham chiếu từ bên ngoài bị giới hạn vào một thành viên của AGGREGATE, được chỉ định làm root. Một tập quy tắc nhất quán áp dụng trong ranh giới của AGGREGATE.
- analysis pattern Một nhóm khái niệm thể hiện một kiến tạo phổ biến trong mô hình hóa nghiệp vụ. Nó có thể chỉ liên quan tới một domain hoặc trải qua nhiều domain (Fowler 1997, tr. 8).
- ASSERTION Một phát biểu về trạng thái đúng của một chương trình tại một thời điểm, không phụ thuộc cách chương trình đạt tới nó. Thường thì ASSERTION đặc tả kết quả của một thao tác hoặc một bất biến của một phần tử thiết kế.
- BOUNDED CONTEXT Phạm vi áp dụng được giới hạn của một model cụ thể. Việc giới hạn các CONTEXT cho thành viên nhóm sự hiểu biết rõ ràng và chia sẻ về cái gì phải nhất quán và cái gì có thể phát triển độc lập.
- client Một phần tử chương trình đang gọi phần tử đang được thiết kế, sử dụng năng lực của nó.
- cohesion Sự nhất quán và phụ thuộc về mặt logic.
- command (còn gọi là modifier) Một thao tác tạo ra thay đổi nào đó cho hệ thống (chẳng hạn gán một biến). Một thao tác chủ ý tạo side effect.
- CONCEPTUAL CONTOUR Sự nhất quán nền tảng của chính domain, mà nếu được phản ánh vào model, có thể giúp thiết kế thích ứng với thay đổi một cách tự nhiên hơn.
- context Bối cảnh mà trong đó một từ hoặc phát biểu xuất hiện, quyết định nghĩa của nó. Xem BOUNDED CONTEXT.

</template>
</Parallel>

<Parallel>
<template #en>

- CONTEXT MAP A representation of the BOUNDED CONTEXTS involved in a project and the actual relationships between them and their models.
- CORE DOMAIN The distinctive part of the model, central to the user's goals, that differentiates the application and makes it valuable.
- declarative design A form of programming in which a precise description of properties actually controls the software. An executable specification.
- deep model An incisive expression of the primary concerns of the domain experts and their most relevant knowledge. A deep model sloughs off superficial aspects of the domain and naive interpretations.
- design pattern A description of communicating objects and classes that are customized to solve a general design problem in a particular context. (Gamma et al. 1995, p. 3)
- distillation A process of separating the components of a mixture to extract the essence in a form that makes it more valuable and useful. In software design, the abstraction of key aspects in a model, or the partitioning of a larger system to bring the CORE DOMAIN to the fore.
- domain A sphere of knowledge, influence, or activity.
- domain expert A member of a software project whose field is the domain of the application, rather than software development. Not just any user of the software, the domain expert has deep knowledge of the subject.
- domain layer That portion of the design and implementation responsible for domain logic within a LAYERED ARCHITECTURE. The domain layer is where the software expression of the domain model lives.
- ENTITY An object fundamentally defined not by its attributes, but by a thread of continuity and identity.
- FACTORY A mechanism for encapsulating complex creation logic and abstracting the type of a created object for the sake of a client.
- function An operation that computes and returns a result without observable side effects.
- immutable The property of never changing observable state after creation.
- implicit concept A concept that is necessary to understand the meaning of a model or design but is never mentioned.
- INTENTION-REVEALING INTERFACE A design in which the names of classes, methods, and other elements convey both the original developer's purpose in creating them and their value to a client developer.

</template>
<template #vi>

- CONTEXT MAP Một biểu diễn về các BOUNDED CONTEXT tham gia vào một dự án và các quan hệ thực tế giữa chúng cùng các model của chúng.
- CORE DOMAIN Phần đặc trưng của model, trung tâm với mục tiêu của người dùng, thứ tạo sự khác biệt cho ứng dụng và làm nó có giá trị.
- declarative design Một hình thức lập trình trong đó một mô tả chính xác về thuộc tính thực sự điều khiển phần mềm. Một specification chạy được.
- deep model Một biểu đạt sắc bén những mối quan tâm chính của chuyên gia domain và tri thức liên quan nhất của họ. Một deep model lột bỏ các khía cạnh bề mặt của domain và các cách diễn giải ngây thơ.
- design pattern Mô tả về các object và class giao tiếp với nhau, được tùy biến để giải một bài toán thiết kế tổng quát trong một ngữ cảnh cụ thể. (Gamma và cộng sự 1995, tr. 3)
- distillation Quá trình tách các thành phần của một hỗn hợp để chiết lấy bản chất theo một dạng có giá trị và hữu dụng hơn. Trong thiết kế phần mềm, là trừu tượng hóa các khía cạnh then chốt trong một model, hoặc phân vùng một hệ thống lớn hơn để đưa CORE DOMAIN lên vị trí nổi bật.
- domain Một phạm vi tri thức, ảnh hưởng hoặc hoạt động.
- domain expert Thành viên của một dự án phần mềm mà lĩnh vực của họ là domain của ứng dụng, chứ không phải phát triển phần mềm. Không phải bất kỳ người dùng phần mềm nào, domain expert có tri thức sâu về chủ đề.
- domain layer Phần của thiết kế và cài đặt chịu trách nhiệm về logic domain trong một LAYERED ARCHITECTURE. Tầng domain là nơi phần diễn đạt phần mềm của domain model sống.
- ENTITY Một object được định nghĩa căn bản không phải bởi các thuộc tính, mà bởi một chuỗi liên tục và bản sắc (identity).
- FACTORY Một cơ chế đóng gói logic tạo phức tạp và trừu tượng hóa kiểu của object được tạo, vì lợi ích của client.
- function Một thao tác tính toán và trả về kết quả mà không có side effect quan sát được.
- immutable Tính chất không bao giờ thay đổi trạng thái quan sát được sau khi tạo.
- implicit concept Một khái niệm cần thiết để hiểu ý nghĩa của một model hay thiết kế nhưng không bao giờ được nhắc tới.
- INTENTION-REVEALING INTERFACE Một thiết kế trong đó tên của class, method và các phần tử khác truyền đạt cả ý định của developer gốc khi tạo chúng lẫn giá trị của chúng với developer client.

</template>
</Parallel>

<Parallel>
<template #en>

- invariant An ASSERTION about some design element that must be true at all times, except during specifically transient situations such as the middle of the execution of a method, or the middle of an uncommitted database transaction.
- iteration A process in which a program is repeatedly improved in small steps. Also, one of those steps.
- large-scale structure A set of high-level concepts, rules, or both that establishes a pattern of design for an entire system. A language that allows the system to be discussed and understood in broad strokes.
- LAYERED ARCHITECTURE A technique for separating the concerns of a software system, isolating a domain layer, among other things.
- life cycle A sequence of states an object can take on between creation and deletion, typically with constraints to ensure integrity when changing from one state to another. May include migration of an ENTITY between systems and different BOUNDED CONTEXTS.
- model A system of abstractions that describes selected aspects of a domain and can be used to solve problems related to that domain.
- MODEL-DRIVEN DESIGN A design in which some subset of software elements corresponds closely to elements of a model. Also, a process of codeveloping a model and an implementation that stay aligned with each other.
- modeling paradigm A particular style of carving out concepts in a domain, combined with tools to create software analogs of those concepts (for example, object-oriented programming and logic programming).
- REPOSITORY A mechanism for encapsulating storage, retrieval, and search behavior which emulates a collection of objects.
- responsibility An obligation to perform a task or know information (WirfsBrock et al. 2003, p. 3).
- SERVICE An operation offered as an interface that stands alone in the model, with no encapsulated state.
- side effect Any observable change of state resulting from an operation, whether intentional or not, even a deliberate update.

</template>
<template #vi>

- invariant Một ASSERTION về một phần tử thiết kế, phải đúng tại mọi thời điểm, trừ những tình huống chuyển tiếp được chỉ định như giữa chừng thực thi một method, hoặc giữa chừng một giao dịch cơ sở dữ liệu chưa commit.
- iteration Một quá trình trong đó một chương trình được cải thiện liên tục bằng các bước nhỏ. Cũng chỉ một trong những bước ấy.
- large-scale structure Một tập khái niệm và/hoặc quy tắc cấp cao thiết lập một pattern thiết kế cho toàn bộ hệ thống. Một ngôn ngữ cho phép bàn về hệ thống và hiểu nó theo nét lớn.
- LAYERED ARCHITECTURE Một kỹ thuật tách các mối quan tâm của một hệ thống phần mềm, trong đó có cô lập một tầng domain.
- life cycle Chuỗi trạng thái mà một object có thể mang giữa lúc tạo và lúc xóa, thường kèm ràng buộc bảo đảm toàn vẹn khi chuyển từ trạng thái này sang trạng thái kia. Có thể gồm việc di trú của một ENTITY giữa các hệ thống và các BOUNDED CONTEXT khác nhau.
- model Một hệ thống trừu tượng mô tả những khía cạnh được chọn của một domain và có thể dùng để giải các bài toán liên quan tới domain đó.
- MODEL-DRIVEN DESIGN Một thiết kế trong đó một tập con của các phần tử phần mềm tương ứng chặt với các phần tử của một model. Cũng là quá trình cùng phát triển một model và một cài đặt giữ đồng bộ với nhau.
- modeling paradigm Một phong cách riêng để tách khái niệm trong một domain, kết hợp với các công cụ tạo phần mềm tương tự của những khái niệm đó (chẳng hạn lập trình hướng đối tượng và lập trình logic).
- REPOSITORY Một cơ chế đóng gói hành vi lưu trữ, truy xuất và tìm kiếm, mô phỏng một tập hợp các object.
- responsibility Nghĩa vụ thực hiện một nhiệm vụ hoặc biết một thông tin (Wirfs-Brock và cộng sự 2003, tr. 3).
- SERVICE Một thao tác được cung cấp như một interface đứng độc lập trong model, không có trạng thái được đóng gói.
- side effect Mọi thay đổi trạng thái quan sát được do một thao tác gây ra, dù cố ý hay không, kể cả cập nhật có chủ đích.

</template>
</Parallel>

<Parallel>
<template #en>

**SIDE-EFFECT-FREE FUNCTION See function.**

</template>
<template #vi>

**SIDE-EFFECT-FREE FUNCTION Xem function.**

</template>
</Parallel>

<Parallel>
<template #en>

- STANDALONE CLASS A class that can be understood and tested without reference to any others, except system primitives and basic libraries.

</template>
<template #vi>

- STANDALONE CLASS Một class có thể được hiểu và kiểm thử mà không cần tham chiếu bất kỳ class nào khác, trừ các nguyên thủy của hệ thống và các thư viện cơ bản.

</template>
</Parallel>

<Parallel>
<template #en>

- stateless The property of a design element that allows a client to use any of its operations without regard to the element's history. A stateless element may use information that is accessible globally and may even change that global information (that is, it may have side effects) but holds no private state that affects its behavior.
- strategic design Modeling and design decisions that apply to large parts of the system. Such decisions affect the entire project and have to be decided at team level.
- supple design A design that puts the power inherent in a deep model into the hands of a client developer to make clear, flexible expressions that give expected results robustly. Equally important, it leverages that same deep model to make the design itself easy for the implementer to mold and reshape to accommodate new insight.
- UBIQUITOUS LANGUAGE A language structured around the domain model and used by all team members to connect all the activities of the team with the software.
- unification The internal consistency of a model such that each term is unambiguous and no rules contradict.
- VALUE OBJECT An object that describes some characteristic or attribute but carries no concept of identity.
- WHOLE VALUE An object that models a single, complete concept.

</template>
<template #vi>

- stateless Tính chất của một phần tử thiết kế cho phép client dùng bất kỳ thao tác nào của nó mà không cần bận tâm lịch sử của phần tử đó. Một phần tử stateless có thể dùng thông tin truy cập toàn cục và thậm chí thay đổi thông tin toàn cục ấy (tức là nó có thể có side effect) nhưng không giữ trạng thái riêng nào chi phối hành vi của mình.
- strategic design Các quyết định mô hình hóa và thiết kế áp dụng cho những phần lớn của hệ thống. Những quyết định như vậy ảnh hưởng toàn dự án và phải được quyết ở cấp nhóm.
- supple design Một thiết kế đặt sức mạnh vốn có của một deep model vào tay developer client để tạo các biểu đạt rõ ràng, linh hoạt, cho kết quả kỳ vọng một cách chắc chắn. Cùng quan trọng không kém, nó tận dụng chính deep model đó để bản thân thiết kế dễ được người cài đặt uốn nắn và định hình lại, thích ứng với hiểu biết mới.
- UBIQUITOUS LANGUAGE Một ngôn ngữ được cấu trúc quanh domain model và được mọi thành viên nhóm dùng để kết nối mọi hoạt động của nhóm với phần mềm.
- unification Tính nhất quán nội tại của một model sao cho mỗi thuật ngữ không mơ hồ và không quy tắc nào mâu thuẫn.
- VALUE OBJECT Một object mô tả một đặc tính hoặc thuộc tính nào đó nhưng không mang khái niệm bản sắc.
- WHOLE VALUE Một object mô hình hóa một khái niệm đơn lẻ, trọn vẹn.

</template>
</Parallel>

