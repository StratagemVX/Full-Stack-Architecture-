// Give each group a concrete observation and a way to investigate mistakes.
const fieldwork={
1:['hard-drive','When the shop opens a file, the machine must turn stored information into work it can perform.','Compare the saved file with the running program. Restarting clears temporary working memory.'],
2:['network','A product page can fail before the shop receives a request.','Check the host name, then the connection, then the page response. A missing page means a server replied.'],
4:['layout-template','A shopper should be able to find and activate the purchase button on a narrow screen.','Try keyboard navigation and a narrow viewport. Check the computed styles of the affected element.'],
5:['braces','Clicking Add to cart starts work. Some results are available immediately and others arrive later.','Write down the order of the calls. Log the quantity before and after the update.'],
6:['hard-drive','A shopper expects to find the cart after leaving the page.','Compare refresh, a new tab and a new session. Record which values survive each change.'],
7:['layers','The cart badge and checkout screen must reflect the same quantity.','Find the component that owns the value. Check its inputs and the update that triggered the render.'],
8:['monitor','A shopper can sometimes see a product before its button responds.','Compare the initial HTML with the page after scripts run. Check when the first click works.'],
11:['server','The shop must keep responding to readers while another order waits for data.','Time the handler and its data calls separately. Check whether other requests slow down too.'],
13:['send','A stock update and a one-time order request have different delivery needs.','Identify who sends the first message, its format and whether the connection stays open.'],
14:['route','The mobile app and the shop website need to interpret the same product records.','Write down one valid request and one invalid request. Check the status and fields for both.'],
16:['database','Each order line must point to an existing book without duplicating the whole catalogue.','Compare row counts and keys before and after a change. Check what happens to missing references.'],
17:['database','Finding a title, retrieving an image and updating inventory have different storage needs.','Identify the lookup key, expected result and freshness requirement before choosing a store.'],
18:['network','Two shoppers may ask for the last copy at nearly the same time.','Trace both operations and inspect the final stock. Repeat with a delayed read.'],
21:['key-round','The shop must recognize a returning customer without exposing private details.','Use fictional accounts. Compare a signed-in session, an expired session and a different account.'],
22:['shield-check','An order crosses a boundary between customer-controlled data and trusted shop code.','Identify the value crossing the boundary. Check which layer enforces the rule and what happens on rejection.'],
26:['flask-conical','Before shipping checkout, reproduce one behaviour with known input and an expected result.','Change one expectation deliberately. A test that still passes may be checking the wrong thing.'],
27:['gauge','A checkout can pass a simple test and still be unusable during a sale.','Set a measurable target and compare the same task before and after one change.'],
28:['terminal','A teammate needs to reproduce a working checkout from the same source files.','Check the working directory, tracked files and tool versions in a clean copy.'],
30:['container','The shop should run consistently when moved to a new host.','Restart from a fresh image. Verify which files came from the image and which require persistent storage.'],
31:['cloud','An online shop needs public pages and restricted access to purchases.','Draw the public entry point and the private resources. Identify who can read each one.'],
32:['git-branch','A release can affect real purchases before a developer spots the mistake.','Record the version and a rollback condition. Check an order before and after deployment.'],
33:['boxes','Changing delivery estimates should have a predictable impact on checkout.','Trace which parts must change, be tested and be released together.'],
34:['workflow','A paid order may trigger a receipt and shipping at different times.','Follow one order ID. Check delayed, repeated and failed work before counting it complete.'],
35:['activity','A slow checkout needs evidence that identifies where time was spent.','Use a single request ID to connect timing and logs. Avoid recording private customer details.'],
36:['gauge','A sale changes both the waiting time for buyers and the cost of running the shop.','Check the unit and time window. Compare normal traffic with the busiest minute.'],
37:['sparkles','A book assistant should recommend real titles from the available catalogue.','Compare the answer with the retrieved records. Try a missing title and check for invented details.'],
38:['timer','A fast first page can still slow down while a shopper types or checks out.','Measure one action under the same conditions twice. Change one bottleneck and repeat.']
}
for(const l of catalogue){
 const [symbol,scene,verify]=fieldwork[l.m]

 l.symbol=symbol
 l.context=scene
 l.verify=verify
}
