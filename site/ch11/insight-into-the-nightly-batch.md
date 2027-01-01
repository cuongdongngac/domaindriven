---
title: "Insight into the Nightly Batch"
description: "Góc nhìn vào tiến trình nightly batch"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình kế toán trong Analysis Patterns</span><span class=\"nav-en\">Accounting Models in Analysis Patterns</span></span>"
  link: "/ch11/accounting-models-in-analysis-patterns"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Analysis Pattern là tri thức để tận dụng</span><span class=\"nav-en\">Analysis Patterns Are Knowledge to Draw On</span></span>"
  link: "/ch11/analysis-patterns-are-knowledge-to-draw-on"
---

<BiHeading anchor="insight-into-the-nightly-batch" en="Insight into the Nightly Batch" vi="Góc nhìn vào tiến trình nightly batch" />

<Parallel>
<template #en>

After a few weeks, the improved Account-based model had started to settle in. As often happens, the clarity of the new design made other problems more visible. The developer (Developer 2) who was adapting the nightly batch to interact with the new design began to see connections between the behavior of the batch and some of the concepts in Analysis Patterns. Here is a summary of some of the concepts he found most relevant.

</template>
<template #vi>

Vài tuần sau, model cải tiến dựa trên Account đã bắt đầu ổn định. Như thường xảy ra, sự sáng rõ của thiết kế mới làm lộ thêm những vấn đề khác. Lập trình viên (Developer 2) đang điều chỉnh nightly batch để tương tác với thiết kế mới bắt đầu thấy những liên hệ giữa hành vi của batch và một số khái niệm trong Analysis Patterns. Dưới đây là tóm tắt vài khái niệm anh ta thấy liên quan nhất.

</template>
</Parallel>

<BiHeading anchor="insight-into-the-nightly-batch-s1" en="Posting Rules" vi="Posting Rules" />

<Parallel>
<template #en>

Accounting systems often provide multiple views of the same basic financial information. One account might track income while another might track an estimated tax on that income. If the system is expected to automatically update the estimated tax account, the implementation of those two accounts becomes very intertwined. There are systems in which the majority of account entries result from such rules; in such a system, the dependency logic gets to be a mess. Even in more modest systems, such cross-posting can be tricky. The first step toward taming the tangle of dependencies is to make these rules explicit by introducing a new object.

</template>
<template #vi>

Các hệ thống kế toán thường cung cấp nhiều góc nhìn trên cùng một thông tin tài chính cơ bản. Một account có thể theo dõi thu nhập, trong khi một account khác theo dõi thuế ước tính trên khoản thu nhập đó. Nếu hệ thống được kỳ vọng tự động cập nhật account thuế ước tính, cài đặt của hai account đó trở nên quấn vào nhau rất chặt. Có những hệ thống trong đó phần lớn các bút toán account đến từ các quy tắc kiểu này; trong hệ thống như vậy, logic phụ thuộc trở thành một đống bừa. Ngay cả trong các hệ thống khiêm tốn hơn, việc cross-posting kiểu này cũng dễ rối. Bước đầu để thuần phục mớ phụ thuộc ấy là làm các quy tắc trở nên tường minh bằng cách đưa vào một object mới.

</template>
</Parallel>

<figure id="fig-11-8" data-figs="11.8">
  <img src="/figs/ch11/fig-11-8.png" alt="Fig. 11.8" />
  <figcaption><strong>Fig. 11.8</strong> The class diagram of the basic posting rule<br><strong>Hình 11.8</strong> Sơ đồ lớp của posting rule cơ bản</figcaption>
</figure>

<Parallel>
<template #en>

A posting rule is triggered by a new Entry in its "input" account. It then derives a new Entry (based on its own calculation Method) and inserts the new Entry into its "output" Account. In a payroll system, an Entry in a salary Account might trigger a Posting Rule that would calculate a 30 percent estimated income tax and insert it as an Entry in the tax withholding Account.

</template>
<template #vi>

Một posting rule được kích hoạt bởi một Entry mới trong account "đầu vào" của nó. Nó rồi suy ra một Entry mới (dựa trên Method tính toán của chính nó) và chèn Entry đó vào Account "đầu ra". Trong một hệ thống tính lương, một Entry trong account lương có thể kích hoạt một Posting Rule tính 30 phần trăm thuế thu nhập ước tính rồi chèn nó vào account thuế khấu trừ như một Entry.

</template>
</Parallel>

<BiHeading anchor="insight-into-the-nightly-batch-s2" en="Executing Posting Rules" vi="Thực thi các Posting Rule" />

<Parallel>
<template #en>

The Posting Rule has established the conceptual dependency between Accounts, but if the pattern stopped there, it could be difficult to follow. One of the trickiest parts of dependency designs is the timing and control of updates. Fowler discusses three options.

</template>
<template #vi>

Posting Rule đã xác lập sự phụ thuộc về khái niệm giữa các Account, nhưng nếu pattern dừng ở đó thì sẽ khó theo dõi. Một trong những phần khó nhất của thiết kế phụ thuộc là thời điểm và quyền kiểm soát việc cập nhật. Fowler bàn ba lựa chọn.

</template>
</Parallel>

<Parallel>
<template #en>

1. "Eager firing" is the most obvious, but typically the least practical. Whenever an Entry is inserted into an Account, it immediately triggers the Posting Rules and all updates are made immediately.
2. "Account-based firing" allows processing to be deferred. At some point, a message is sent to an Account and it triggers its Posting Rules to process all Entries inserted since its last firing.
3. Finally, "Posting-Rule-based firing" is initiated by an external agent, which tells the Posting Rule to fire. The Posting Rule is responsible for looking up all Entries made to its input Accounts since the last time it fired.

</template>
<template #vi>

1. "Eager firing" (kích hoạt tức thì) là hiển nhiên nhất, nhưng thường kém thực tế nhất. Mỗi khi một Entry được chèn vào Account, nó lập tức kích hoạt các Posting Rule và mọi cập nhật được thực hiện ngay.
2. "Account-based firing" (kích hoạt theo account) cho phép hoãn việc xử lý. Đến một thời điểm, một thông điệp được gửi tới Account và Account kích hoạt các Posting Rule của nó để xử lý mọi Entry đã chèn kể từ lần kích hoạt trước.
3. Cuối cùng, "Posting-Rule-based firing" (kích hoạt theo posting rule) được một tác nhân bên ngoài khởi phát, bảo Posting Rule chạy. Posting Rule chịu trách nhiệm tra mọi Entry đã ghi vào account đầu vào của nó kể từ lần chạy trước.

</template>
</Parallel>

<Parallel>
<template #en>

Although firing modes can be mixed in a system, each particular set of rules needs to have one clearly defined point of initiation and responsibility for identifying input Account Entries. The addition of the three firing modes to the UBIQUITOUS LANGUAGE is as important to the success of the pattern as the model object definitions themselves. It eliminates ambiguity and guides decision making directly to a clearly defined set of choices. These modes identify an easily overlooked challenge and provide vocabulary to support clear discussion.

</template>
<template #vi>

Dù các chế độ kích hoạt có thể trộn lẫn trong một hệ thống, mỗi bộ quy tắc cụ thể cần có một điểm khởi phát và trách nhiệm nhận diện các Entry account đầu vào được xác định rõ ràng. Việc đưa ba chế độ kích hoạt này vào UBIQUITOUS LANGUAGE quan trọng cho thành công của pattern không kém chính các định nghĩa object trong model. Nó loại bỏ sự mơ hồ và đưa việc ra quyết định thẳng tới một tập lựa chọn đã được định nghĩa rõ. Các chế độ này chỉ ra một thử thách hay bị bỏ qua và cung cấp từ vựng cho thảo luận sáng rõ.

</template>
</Parallel>

<Parallel>
<template #en>

Developer 2 needed a sounding board to discuss his new ideas. He met up his colleague (Developer 1), the developer who had been primarily responsible for modeling the accruals.

</template>
<template #vi>

Developer 2 cần một tấm bảng phản biện để bàn ý tưởng mới. Anh gặp đồng nghiệp (Developer 1), lập trình viên vốn chịu trách nhiệm chính trong việc mô hình hóa các accrual.

</template>
</Parallel>

<Parallel>
<template #en>

- Developer 2: At some point, the nightly batch started being a place where we swept stuff under the rug. There is domain logic implicit in what the script does, and it's been getting more and more complicated. For a long time I've wanted to do a model-

</template>
<template #vi>

- Developer 2: Từ một lúc nào đó, nightly batch trở thành chỗ chúng ta quét rác dưới thảm. Có logic domain ngầm trong việc script làm, và nó ngày càng phức tạp. Lâu nay tôi vẫn muốn làm một thiết kế hướng model cho

</template>
</Parallel>

<Parallel>
<template #en>

driven design for the batch, separate out a domain layer, and make the script itself a simple layer on top of the domain. But I could never figure out what that domain model would be like. It seemed like maybe it was just some procedures that didn't really make sense as objects. As I've been reading the section in Analysis Patterns on Posting Rules, I've been getting some ideas. Here's what I had in mind. [Hands over a sketch]

</template>
<template #vi>

cho batch, tách riêng một tầng domain, và biến chính script thành một tầng đơn giản nằm trên tầng domain. Nhưng tôi chẳng bao giờ hình dung nổi domain model đó sẽ như thế nào. Có vẻ nó chỉ là vài thủ tục không thật hợp làm object. Cứ đọc mục Posting Rules trong Analysis Patterns là tôi lại có thêm ý tưởng. Đây là thứ tôi nghĩ tới. [Đưa qua một bản phác]

</template>
</Parallel>

<Parallel>
<template #en>

Developer 1: What is this "Posting Service"?

</template>
<template #vi>

Developer 1: Cái "Posting Service" này là gì?

</template>
</Parallel>

<figure id="fig-11-9" data-figs="11.9">
  <img src="/figs/ch11/fig-11-9.png" alt="Fig. 11.9" />
  <figcaption><strong>Fig. 11.9</strong> A shot at using Posting Rules in the batch<br><strong>Hình 11.9</strong> Một phương án dùng Posting Rules trong batch</figcaption>
</figure>

<Parallel>
<template #en>

- Developer 2: That is a FACADE that exposes the accounting application's API and presents it as a SERVICE. I actually made that a while back to simplify the batch code, and it also gave me an INTENTION-REVEALING INTERFACE for posting to the legacy system.
- Developer 1: Interesting. So, which firing style do you plan to use for these Posting Rules?
- Developer 2: I hadn't really gotten that far.
- Developer 1: Eager Firing would work for Accruals, since the batch actually tells the Asset to insert them, but it wouldn't work for Payments, which get entered during the day.
- Developer 2: I don't think we would want to couple the calculation method that tightly to the batch anyway. If we ever decided to trigger interest calculations at a different time, it would mess things up. And it just doesn't seem right, conceptually.

</template>
<template #vi>

- Developer 2: Đó là một FACADE phơi API của ứng dụng kế toán và trình bày nó như một SERVICE. Tôi thực ra đã làm nó từ trước để đơn giản hóa code batch, và nó cũng cho tôi một INTENTION-REVEALING INTERFACE để ghi sổ vào hệ thống legacy.
- Developer 1: Thú vị đấy. Vậy cậu định dùng kiểu kích hoạt nào cho các Posting Rule này?
- Developer 2: Tôi chưa nghĩ xa đến thế.
- Developer 1: Eager Firing sẽ chạy được cho Accrual, vì batch thực sự bảo Asset chèn chúng, nhưng sẽ không chạy cho Payment — những thứ được nhập trong ngày.
- Developer 2: Tôi nghĩ chúng ta cũng chẳng muốn ghép method tính toán chặt đến thế vào batch. Nếu có ngày ta quyết định kích hoạt tính lãi vào thời điểm khác, nó sẽ làm hỏng mọi thứ. Và về khái niệm, nó cũng chẳng ổn.

</template>
</Parallel>

<Parallel>
<template #en>

- Developer 1: It sounds like Posting-Rule-based firing. The batch tells each Posting Rule to execute, and the rule goes and looks for appropriate new Entries and then does its thing. That's pretty much the way you've drawn it.
- Developer 2: So then we avoid creating a lot of dependencies on the batch design, and the batch keeps control. That sounds right.
- Developer 1: I'm still a little vague on the interaction of these objects with the Accounts and Entries.
- Developer 2: You and me both. The examples in the book create a direct link between the Accounts and the Posting Rules. That is kind of logical, but I don't think it will work very well for us. We have to instantiate these objects from data each time, so we would have to figure out which rule applies in order to associate it. Meanwhile, the Asset object is the one that knows the content of each Account, and therefore which rule to apply. Anyway, what about the rest of this?
- Developer 1: I hate to nitpick, but I don't think that we're using "Method" right. I think the concept is that the Method computes the amount to be posted-like, say, a 20 percent tax withholding on income. But in our case, that's simple: it's always the full amount being posted. I think the Posting Rule itself is supposed to know which Account to post to, which corresponds to our "ledger name."
- Developer 2: Oh. So if the Posting Rule is responsible for knowing the correct ledger name, we probably don't need Method at all.

</template>
<template #vi>

- Developer 1: Nghe như Posting-Rule-based firing. Batch bảo từng Posting Rule thực thi, và quy tắc tự đi tìm các Entry mới phù hợp rồi làm việc của mình. Gần như đúng cái cậu đã vẽ.
- Developer 2: Như thế chúng ta tránh tạo quá nhiều phụ thuộc vào thiết kế batch, và batch giữ quyền kiểm soát. Nghe hợp lý.
- Developer 1: Tôi vẫn còn mơ hồ về tương tác của các object này với Account và Entry.
- Developer 2: Tôi cũng vậy. Các ví dụ trong sách tạo liên kết trực tiếp giữa Account và Posting Rule. Cái đó có lý, nhưng tôi không nghĩ nó chạy tốt với chúng ta. Ta phải khởi tạo các object này từ dữ liệu mỗi lần, nên ta phải đoán xem quy tắc nào áp dụng để gắn nó. Trong lúc đó, chính object Asset mới biết nội dung của từng Account, và do đó biết quy tắc nào áp dụng. Anyway, còn phần còn lại thì sao?
- Developer 1: Nói ra thì khó nghe, nhưng tôi nghĩ chúng ta đang dùng "Method" chưa đúng. Tôi hiểu khái niệm là Method tính số tiền sẽ ghi sổ — như 20 phần trăm thuế khấu trừ trên thu nhập. Nhưng trong trường hợp của ta thì điều đó đơn giản: luôn là toàn bộ số tiền được ghi. Tôi nghĩ chính Posting Rule phải biết ghi vào Account nào, tương ứng với "tên sổ cái" của ta.
- Developer 2: Ồ. Vậy nếu Posting Rule chịu trách nhiệm biết đúng tên sổ cái, có khi ta chẳng cần Method.

</template>
</Parallel>

<Parallel>
<template #en>

Actually, this whole business of choosing the right ledger name

</template>
<template #vi>

Thực ra, toàn bộ chuyện chọn đúng tên sổ cái

</template>
</Parallel>

<Parallel>
<template #en>

- is getting more and more complicated. It is already a combination of the type of income (fee or interest) with the "asset class" (a category the business applies to each Asset). That is one place I'm hoping this new model will help.
- Developer 1: OK, let's focus there. The Posting Rule is responsible for choosing the ledger based on attributes of the Account. For now, we can make it a straightforward way to handle asset class and the distinction between interest and fees. In the future, you'll have an OBJECT MODEL you can enhance to handle more complex cases.

</template>
<template #vi>

- đang ngày càng phức tạp. Nó đã là tổ hợp giữa loại thu nhập (phí hay lãi) với "asset class" (một phân loại nghiệp vụ gán cho mỗi Asset). Đó là một chỗ tôi mong model mới sẽ giúp được.
- Developer 1: OK, tập trung vào đó. Posting Rule chịu trách nhiệm chọn sổ cái dựa trên thuộc tính của Account. Trước mắt, ta có thể làm một cách thẳng để xử lý asset class và sự phân biệt lãi với phí. Về sau, cậu sẽ có một OBJECT MODEL có thể nâng cấp để xử lý các ca phức tạp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Developer 2: I need to think about this some more. Let me mull it over, and reread the patterns, and then I'll take another stab at it. Could I talk with you about this again tomorrow afternoon?

</template>
<template #vi>

Developer 2: Tôi cần suy nghĩ thêm. Để tôi ngẫm, đọc lại các pattern, rồi tôi sẽ thử một lần nữa. Chiều mai mình nói tiếp về chuyện này được không?

</template>
</Parallel>

<Parallel>
<template #en>

Over the next few days, the two developers worked out a model and refactored the code so that the batch simply iterated through the Assets, sending a few self-explanatory messages to each and then committing the database transactions. The complexity was shifted into the domain layer, where an object model made it both more explicit and more abstract.

</template>
<template #vi>

Trong vài ngày sau, hai lập trình viên chốt một model và tái cấu trúc code sao cho batch chỉ việc duyệt qua các Asset, gửi vài thông điệp tự giải thích cho mỗi asset rồi commit các giao dịch cơ sở dữ liệu. Độ phức tạp được chuyển vào tầng domain, nơi một object model làm nó vừa tường minh hơn vừa trừu tượng hơn.

</template>
</Parallel>

<figure id="fig-11-11" data-figs="11.11">
  <img src="/figs/ch11/fig-11-11.png" alt="Fig. 11.11" />
  <figcaption><strong>Fig. 11.11</strong> Sequence diagram showing rule firing<br><strong>Hình 11.11</strong> Sơ đồ tuần tự thể hiện việc kích hoạt quy tắc</figcaption>
</figure>

<Parallel>
<template #en>

The developers departed considerably from the details of the models presented in Analysis Patterns, yet they felt they had preserved the essence of the concepts. They were a little uncomfortable about involving the Asset in the selection of the Posting Rule. They went that way because the Asset had the knowledge of the nature of each Account (fee or interest) and was also the natural access point for the script. To have associated the rule object directly with the Account would have required a collaboration with the Asset object on each instantiation of the objects (each time the batch was run). Instead, they let the Asset object look up the two relevant rules through their SINGLETON access and pass them the appropriate Account. It seemed to make the code much more direct and so they made a pragmatic decision.

</template>
<template #vi>

Hai lập trình viên rời xa khá nhiều so với chi tiết các model trình bày trong Analysis Patterns, nhưng họ thấy mình đã giữ được tinh thần cốt lõi của các khái niệm. Hơi áy náy vì đã để Asset dính vào việc chọn Posting Rule. Họ đi theo hướng đó vì Asset nắm hiểu biết về bản chất từng Account (phí hay lãi) và cũng là điểm truy cập tự nhiên cho script. Nếu gắn object quy tắc trực tiếp với Account thì mỗi lần khởi tạo object (mỗi lần chạy batch) lại phải cộng tác với object Asset. Thay vào đó, họ để object Asset tra hai quy tắc liên quan qua lối truy cập SINGLETON của chúng rồi truyền cho chúng Account phù hợp. Có vẻ code trở nên trực tiếp hơn hẳn, nên họ đưa ra một quyết định thực dụng.

</template>
</Parallel>

<Parallel>
<template #en>

They both felt that conceptually it would have been better to associate Posting Rules only with Accounts, while keeping the Asset focused on its job of generating Accruals. They hoped that subsequent refactorings and deeper insight would bring them back to this and show them a way to make this clean division without losing the obviousness of the code.

</template>
<template #vi>

Cả hai đều thấy, về khái niệm thì đẹp hơn nếu chỉ gắn Posting Rule với Account, giữ Asset tập trung vào nhiệm vụ sinh Accrual. Họ mong các lần tái cấu trúc và hiểu biết sâu hơn sau này sẽ đưa họ quay lại chỗ đó và chỉ ra cách thực hiện sự phân chia sạch sẽ này mà không mất đi tính hiển nhiên của code.

</template>
</Parallel>

