---
title: "STRATEGY (A.K.A. POLICY)"
description: "Strategy (a.k.a. Policy)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 12: Liên kết design pattern với mô hình</span><span class=\"nav-en\">Chapter 12: Relating Design Patterns to the Model</span></span>"
  link: "/ch12/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Composite</span><span class=\"nav-en\">COMPOSITE</span></span>"
  link: "/ch12/composite"
---

<BiHeading anchor="strategy-a-k-a-policy" en="STRATEGY (A.K.A. POLICY)" vi="Strategy (a.k.a. Policy)" />

<figure id="fig-12-1" data-figs="12.1">
  <img src="/figs/ch12/fig-12-1.png" alt="Fig. 12.1" />
  <figcaption><strong>Fig. 12.1</strong> A SERVICE interface with options will need conditional logic.<br><strong>Hình 12.1</strong> Một interface SERVICE có các tùy chọn sẽ cần logic điều kiện.</figcaption>
</figure>

<Parallel>
<template #en>

Define a family of algorithms, encapsulate each one, and make them interchangeable. STRATEGY lets the algorithm vary independently from clients that use it. [Gamma et al. 1995]

</template>
<template #vi>

Định nghĩa một họ các thuật toán, đóng gói từng thuật toán, và làm chúng có thể thay thế cho nhau. STRATEGY cho phép thuật toán biến đổi độc lập với các client sử dụng nó. [Gamma và cộng sự 1995]

</template>
</Parallel>

<Parallel>
<template #en>

Domain models contain processes that are not technically motivated but actually meaningful in the problem domain. When alternative processes must be provided, the complexity of choosing the appropriate process combines with the complexity of the multiple processes themselves, and things get out of hand.

</template>
<template #vi>

Domain model chứa các quy trình không xuất phát từ động cơ kỹ thuật mà thực sự có ý nghĩa trong problem domain. Khi phải cung cấp các quy trình thay thế, độ phức tạp của việc chọn quy trình phù hợp cộng dồn với độ phức tạp của chính nhiều quy trình đó, và mọi thứ mất kiểm soát.

</template>
</Parallel>

<Parallel>
<template #en>

When we model processes, we often realize that there is more than one legitimate way of doing them. As we start to describe these options, our definition of the process becomes clumsy and complicated. The actual behavioral alternatives we are choosing between are obscured as they are mixed in with the rest of the behavior.

</template>
<template #vi>

Khi mô hình hóa các quy trình, ta thường nhận ra có nhiều hơn một cách làm chính đáng. Ngay khi bắt đầu mô tả các lựa chọn ấy, định nghĩa của quy trình trở nên vụng về và phức tạp. Các phương án hành vi thật sự mà ta đang chọn giữa chúng bị che mờ khi trộn lẫn vào phần hành vi còn lại.

</template>
</Parallel>

<Parallel>
<template #en>

We would like to separate this variation from the main concept of the process. Then we would be able to see both the main process and the options more clearly. The STRATEGY pattern, already well established in the software design community, addresses this very issue, though the focus is technical. Here it is being applied as a concept in a model and reflected in the code implementation of that model. There is the same need to decouple the highly variable part of the process from the more stable part.

</template>
<template #vi>

Ta muốn tách sự biến thiên đó ra khỏi khái niệm chính của quy trình. Khi đó ta sẽ thấy rõ hơn cả quy trình chính lẫn các lựa chọn. Pattern STRATEGY, vốn đã vững vàng trong cộng đồng thiết kế phần mềm, giải đúng vấn đề này, dù trọng tâm là kỹ thuật. Ở đây nó được áp dụng như một khái niệm trong model và phản ánh vào phần cài đặt code của model đó. Cũng là cùng một nhu cầu: tách phần biến thiên mạnh của quy trình khỏi phần ổn định hơn.

</template>
</Parallel>

<Parallel>
<template #en>

**Therefore:**

</template>
<template #vi>

**Vậy nên:**

</template>
</Parallel>

<Parallel>
<template #en>

Factor the varying part of a process into a separate "strategy" object in the model. Factor apart a rule and the behavior it governs. Implement the rule or substitutable process following the STRATEGY design pattern. Multiple versions of the strategy object represent different ways the process can be done.

</template>
<template #vi>

Tách phần biến thiên của một quy trình thành một object "strategy" riêng trong model. Tách riêng một quy tắc khỏi hành vi mà nó chi phối. Cài đặt quy tắc hoặc quy trình có thể thay thế theo design pattern STRATEGY. Nhiều phiên bản của object strategy thể hiện những cách khác nhau để thực hiện quy trình.

</template>
</Parallel>

<Parallel>
<template #en>

Whereas the conventional view of STRATEGY as a design pattern focuses on the ability to substitute different algorithms, its use as a domain pattern focuses on its ability to express a concept, usually a process or a policy rule.

</template>
<template #vi>

Trong khi cách nhìn truyền thống về STRATEGY như một design pattern tập trung vào khả năng thay các thuật toán khác nhau, thì việc dùng nó làm domain pattern tập trung vào khả năng diễn đạt một khái niệm — thường là một quy trình hoặc một quy tắc chính sách.

</template>
</Parallel>

<BiHeading anchor="strategy-a-k-a-policy-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="strategy-a-k-a-policy-s2" en="Route-Finding Policies" vi="Các chính sách tìm lộ trình" />

<Parallel>
<template #en>

A Route Specification is being passed to a Routing Service, whose job is to construct a detailed Itinerary that satisfies the SPECIFICATION. This SERVICE is an optimization engine that can be tuned to find either the fastest route or the cheapest one.

</template>
<template #vi>

Một Route Specification được đưa vào Routing Service, việc của nó là dựng một Itinerary chi tiết thỏa mãn SPECIFICATION. SERVICE này là một optimization engine có thể được tinh chỉnh để tìm lộ trình nhanh nhất hoặc rẻ nhất.

</template>
</Parallel>

<figure id="fig-12-2" data-figs="12.2">
  <img src="/figs/ch12/fig-12-2.png" alt="Fig. 12.2" />
  <figcaption><strong>Fig. 12.2</strong> Options determined by choice of STRATEGY (POLICY) passed as argument<br><strong>Hình 12.2</strong> Các lựa chọn được quyết định bởi STRATEGY (POLICY) được truyền vào như tham số</figcaption>
</figure>

<Parallel>
<template #en>

This setup looks OK, but a detailed look at the routing code would reveal conditionals in every computation, making the decision between fastest or cheapest appear all over the place. More trouble will come when new criteria are added to make more subtle choices between routes.

</template>
<template #vi>

Bố cục này trông ổn, nhưng nhìn kỹ code định tuyến sẽ lộ các câu lệnh rẽ nhánh trong mọi phép tính, khiến quyết định nhanh-nhất hay rẻ-nhất xuất hiện khắp nơi. Rắc rối lớn hơn sẽ đến khi thêm các tiêu chí mới để chọn giữa các lộ trình một cách tinh tế hơn.

</template>
</Parallel>

<Parallel>
<template #en>

One approach is to separate those tuning parameters into STRATEGIES. Then they can be represented explicitly, passed into the Routing Service as a parameter.

</template>
<template #vi>

Một hướng là tách các tham số tinh chỉnh đó thành các STRATEGY. Khi đó chúng có thể được biểu hiện tường minh và truyền vào Routing Service như một tham số.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch12/misc-056.png" alt="illustration" />

<Parallel>
<template #en>

The Routing Service now handles all requests in the same, unconditional way, looking for a sequence of Legs with a low magnitude, as computed by the Leg Magnitude Policy.

</template>
<template #vi>

Giờ Routing Service xử lý mọi yêu cầu theo cùng một cách không điều kiện, tìm một chuỗi Leg có độ lớn thấp, như được tính bởi Leg Magnitude Policy.

</template>
</Parallel>

<Parallel>
<template #en>

This design has the advantages that motivate the STRATEGY pattern in Design Patterns. On the level of application versatility and flexibility, the behavior of the Routing Service can now be controlled and extended by installing an appropriate Leg Magnitude Policy. The STRATEGIES illustrated in <FigRef figs="12.2">Figure 12.2</FigRef> (fastest or cheapest) are only the most obvious ones. Combinations that balance speed and cost are likely. There may be other factors altogether, such as a bias toward booking cargo on the company's own transports rather than subcontracting to carry them on the transports of other shipping companies. These modifications could have been made without resorting to STRATEGIES, but the logic would have wound through the internals of the Routing Service and bloated its interface. The decoupling does make it clear and easily testable.

</template>
<template #vi>

Thiết kế này mang những lợi thế vốn là động cơ của pattern STRATEGY trong Design Patterns. Ở mức đa dụng và linh hoạt của ứng dụng, hành vi của Routing Service giờ có thể được điều khiển và mở rộng bằng cách cài một Leg Magnitude Policy phù hợp. Các STRATEGY minh họa trong <FigRef figs="12.2">Hình 12.2</FigRef> (nhanh nhất hay rẻ nhất) chỉ là những cái hiển nhiên nhất. Các tổ hợp cân bằng giữa tốc độ và chi phí nhiều khả năng sẽ xuất hiện. Còn có thể có các yếu tố khác hẳn, như thiên hướng đặt cargo lên phương tiện của chính công ty thay vì thuê thầu chở trên phương tiện của các hãng vận tải khác. Những chỉnh sửa ấy lẽ ra vẫn làm được mà không cần STRATEGY, nhưng logic sẽ len lỏi khắp nội bộ Routing Service và làm phình to interface của nó. Chính sự tách rời này làm cho thiết kế sáng rõ và dễ kiểm thử.

</template>
</Parallel>

<Parallel>
<template #en>

A fundamentally important rule in the domain, the basis of choosing one Leg over another when building an Itinerary, is now explicit and distinct. It conveys the knowledge that a specific attribute (potentially derived) of an individual leg, boiled down to a single number, is the basis for routing. This makes possible a simple statement in the language of the domain that defines the Routing Service's behavior: The Routing Service chooses an Itinerary with a minimum total magnitude of the Legs based on the chosen STRATEGY.

</template>
<template #vi>

Một quy luật vốn cơ bản trong domain — nền tảng cho việc chọn Leg này thay Leg khác khi dựng Itinerary — giờ đã tường minh và tách biệt. Nó truyền tải hiểu biết rằng một thuộc tính cụ thể (có thể suy sinh) của từng chặng, cô đọng thành một con số duy nhất, là căn cứ cho định tuyến. Điều này cho phép một phát biểu đơn giản bằng ngôn ngữ của domain định nghĩa hành vi của Routing Service: Routing Service chọn Itinerary có tổng độ lớn của các Leg nhỏ nhất, theo STRATEGY được chọn.

</template>
</Parallel>

<Parallel>
<template #en>

Note: This discussion implies that the Routing Service is actually evaluating Legs as it searches for an Itinerary. This approach is conceptually straightforward, and it could make a reasonable prototype implementation, but it is probably unacceptably inefficient. This application will be taken up again in Chapter 14, "Maintaining Model Integrity," where the same interface will be used with a completely different implementation of the Routing Service.

</template>
<template #vi>

Ghi chú: Thảo luận này ngầm hiểu Routing Service thực sự đánh giá từng Leg khi tìm Itinerary. Cách tiếp cận này đơn giản về khái niệm và có thể làm một nguyên mẫu cài đặt hợp lý, nhưng nhiều khả năng kém hiệu quả đến mức không chấp nhận được. Ứng dụng này sẽ được nhắc lại ở Chương 14, "Duy trì tính nguyên vẹn của model", nơi cùng interface đó sẽ được dùng với một cài đặt hoàn toàn khác của Routing Service.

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

When we use the technical design pattern in the domain layer, we have to add an additional motivation, another layer of meaning. When the STRATEGY corresponds to an actual business strategy or policy, the pattern becomes more than just a useful implementation technique (though that too is valuable as far as it goes).

</template>
<template #vi>

Khi dùng technical design pattern trong tầng domain, ta phải thêm một động cơ nữa, một tầng nghĩa nữa. Khi STRATEGY tương ứng với một chiến lược hay chính sách kinh doanh thực, pattern trở nên nhiều hơn một kỹ thuật cài đặt hữu ích (dù điều đó, trong phạm vi của nó, cũng có giá trị).

</template>
</Parallel>

<Parallel>
<template #en>

The consequences of the design pattern fully apply. For example, in Design Patterns, Gamma et al. point out that clients must be aware of different STRATEGIES, which is also a modeling concern. A concern purely of implementation is that STRATEGIES can increase the number of objects in the application. If that is a problem, the overhead can be reduced by implementing STRATEGIES as stateless objects that contexts can share. The extensive discussion of implementation approaches in Design Patterns all applies here. This is because we are still using a STRATEGY. Our motivations are partially different, which will affect some choices, but the experience embedded in the design pattern is at our disposal.

</template>
<template #vi>

Các hệ quả của design pattern vẫn áp dụng trọn vẹn. Chẳng hạn, trong Design Patterns, Gamma và cộng sự chỉ ra rằng client phải ý thức về các STRATEGY khác nhau — điều này cũng là một mối quan tâm của mô hình hóa. Một mối quan tâm thuần cài đặt là STRATEGY có thể làm tăng số object trong ứng dụng. Nếu đó là vấn đề, chi phí có thể giảm bằng cách cài đặt STRATEGY thành các object không trạng thái mà các context có thể chia sẻ. Toàn bộ thảo luận sâu về các cách cài đặt trong Design Patterns đều áp dụng ở đây. Vì ta vẫn đang dùng một STRATEGY. Động cơ của ta khác một phần, điều đó sẽ ảnh hưởng tới vài lựa chọn, nhưng kinh nghiệm kết tinh trong design pattern vẫn nằm trong tầm tay ta.

</template>
</Parallel>

